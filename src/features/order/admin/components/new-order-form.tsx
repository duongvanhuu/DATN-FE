"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";
import { FormProvider, useForm, useFormContext, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import { LocationFields } from "@/features/account/components/location-fields";
import { Section } from "@/features/account/components/section";
import { CustomerSearch } from "@/features/account/admin/components/customer-search";
import { useCustomer } from "@/features/account/admin/hooks";
import { useCan } from "@/features/account/hooks";
import { ItemSearch } from "@/features/inventory/admin/components/item-search";
import { lookupItems, useWarehouses } from "@/features/inventory/admin/hooks";
import { parseCount } from "@/features/inventory/admin/stock-doc";
import { ApiError } from "@/lib/api-client";
import type { CustomerRow, PaymentOption, Quote, StockItem, Warehouse } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { createOrderKeys, isNetworkError, paymentOptions, sendOrder, toQuoteRequest, withFormFields } from "../../checkout";
import { ChoiceCard } from "../../components/choice-card";
import { OrderMoney } from "../../components/order-summary";
import { useQuote } from "../../hooks";
import { PAYMENT_LABELS } from "../../labels";
import { createOrder, moveOrder, useRefreshAdmin } from "../hooks";
import { markCreated } from "../just-created";
import { checkLines, itemsOf, lineErrorsOf, type NewOrder, newOrderSchema, type NewOrderValues, type OrderLine, staffMethods, toCreateRequest } from "../new-order";

const quantityId = (variantId: number) => `so-luong-${variantId}`;

/** Khách gọi điện, nhắn Zalo hoặc đứng ở quầy: nhân viên lên đơn giúp. */
/** @param customerId mở từ trang của một khách thì chọn sẵn khách đó */
export function NewOrderScreen({ methods, customerId }: { methods: PaymentOption["method"][]; customerId: number | null }) {
  const router = useRouter();
  const canProcess = useCan("order.process");
  const { data: warehouses, error } = useWarehouses();
  const customer = useCustomer(customerId);
  const [formNumber, setFormNumber] = useState(1);
  if (error) return <FormError>{error.message}</FormError>;
  if (!warehouses || customer.isLoading) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;
  if (!canProcess) return <Notice heading="h2" title="Bạn không có quyền tạo đơn" />;
  const active = warehouses.filter((w) => w.isActive);
  if (active.length === 0) return <Notice heading="h2" title="Chưa có kho nào đang dùng">Thêm kho ở mục Các kho trước.</Notice>;
  return (
    <NewOrderForm
      // Next giữ trang cũ ẩn trong bộ nhớ. Không đổi key thì lần sau mở lại vẫn thấy đơn vừa tạo
      key={formNumber}
      warehouses={active}
      methods={methods}
      firstCustomer={formNumber === 1 ? (customer.data ?? null) : null}
      onCreated={(code) => {
        setFormNumber(formNumber + 1);
        markCreated(code);
        router.push(`/admin/don-hang/${code}`);
      }}
    />
  );
}

type FormProps = { warehouses: Warehouse[]; methods: PaymentOption["method"][]; firstCustomer: CustomerRow | null; onCreated: (code: string) => void };

function NewOrderForm({ warehouses, methods, firstCustomer, onCreated }: FormProps) {
  const refresh = useRefreshAdmin();
  const form = useForm<NewOrderValues, unknown, NewOrder>({
    resolver: zodResolver(newOrderSchema),
    defaultValues: {
      fulfillmentType: "DELIVERY",
      customerName: firstCustomer?.fullName ?? "",
      customerPhone: firstCustomer?.phone ?? "",
      customerEmail: firstCustomer?.email ?? "",
      shippingAddress: { provinceId: 0, wardId: 0, street: "" },
      warehouseId: mainWarehouse(warehouses),
      couponCode: "",
      channelNote: "",
      internalNote: "",
    },
  });
  const { register, handleSubmit, setError, setValue, control, formState } = form;
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const [orderKeys] = useState(createOrderKeys);
  const searchRef = useRef<HTMLInputElement>(null);
  /** Nút nào vừa được bấm: tạo đơn thường, hay tạo rồi giao luôn tại quầy. */
  const handsOver = useRef(false);

  const [customer, setCustomer] = useState(firstCustomer);
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [lineErrors, setLineErrors] = useState<Record<number, string>>({});
  const [noLines, setNoLines] = useState(false);
  const [chosenMethod, setChosenMethod] = useState<PaymentOption["method"]>("COD");
  useLeaveWarning(lines.length > 0 && !isSubmitting);

  const [fulfillmentType, shippingAddress, warehouseId, couponCode] = useWatch({ control, name: ["fulfillmentType", "shippingAddress", "warehouseId", "couponCode"] });
  const quoteRequest = toQuoteRequest(itemsOf(lines), { fulfillmentType, shippingAddress, warehouseId }, { couponCode: couponCode.trim() });
  const quoteQuery = useQuote(quoteRequest, true, 400);
  const quote = quoteRequest ? quoteQuery.data : null;
  const couponProblem = quote?.coupon && !quote.coupon.applied ? (quote.coupon.reason ?? "không đủ điều kiện") : undefined;
  const options = staffMethods(paymentOptions(quote ?? undefined, { paymentMethods: methods }, fulfillmentType));
  const usable = options.filter((option) => option.available).map((option) => option.method);
  const method = usable.includes(chosenMethod) ? chosenMethod : usable.at(0);
  // Khách trả tiền mặt và cầm hàng về ngay tại quầy: tạo đơn và giao được trong một lần bấm
  const canHandOver = fulfillmentType === "PICKUP" && method === "CASH";

  const pickCustomer = (next: CustomerRow) => {
    setCustomer(next);
    // Khách chưa lưu số điện thoại hay email thì giữ thứ nhân viên đã gõ
    setValue("customerName", next.fullName, { shouldValidate: formState.isSubmitted });
    if (next.phone) setValue("customerPhone", next.phone, { shouldValidate: formState.isSubmitted });
    if (next.email) setValue("customerEmail", next.email, { shouldValidate: formState.isSubmitted });
  };
  const changeLines = (next: OrderLine[]) => {
    setLines(next);
    setLineErrors({});
    setNoLines(false);
  };
  /** Chọn từ gợi ý thì nhảy tới ô số lượng; quét mã thì cộng một rồi quét tiếp. Dòng mới bắt đầu từ mức mua tối thiểu của món. */
  const add = (item: StockItem, isScan: boolean) => {
    const line = lines.find((l) => l.item.variantId === item.variantId);
    if (isScan) {
      const quantity = formatNumber(line ? (parseCount(line.quantity) ?? 0) + 1 : item.minOrderQty);
      changeLines(line ? lines.map((l) => (l === line ? { ...l, quantity } : l)) : [...lines, { item, quantity }]);
      searchRef.current?.focus();
      return;
    }
    // Ghi sẵn mức mua tối thiểu, thường là 1: phần lớn khách tại quầy mua một cái. Bôi đen luôn để gõ số khác là thay được ngay
    if (!line) changeLines([...lines, { item, quantity: formatNumber(item.minOrderQty) }]);
    // Dòng mới chưa vẽ xong, đợi một nhịp mới đặt con trỏ được
    requestAnimationFrame(() => {
      const input = document.getElementById(quantityId(item.variantId));
      if (input instanceof HTMLInputElement) input.select();
    });
  };
  const changeWarehouse = async (id: number) => {
    if (lines.length === 0) return;
    const items = await lookupItems(
      lines.map((line) => line.item.sku),
      id,
    ).catch(() => []);
    const stock = new Map(items.map((item) => [item.variantId, item]));
    setLineErrors({});
    setLines((current) => current.map((line) => ({ ...line, item: stock.get(line.item.variantId) ?? line.item })));
  };

  const areLinesReady = () => {
    const found = checkLines(lines);
    setLineErrors(found);
    setNoLines(lines.length === 0);
    const wrong = Object.keys(found).at(0);
    if (wrong) document.getElementById(quantityId(Number(wrong)))?.focus();
    else if (lines.length === 0) searchRef.current?.focus();
    return lines.length > 0 && !wrong;
  };
  const save = (values: NewOrder) => {
    if (!areLinesReady() || !method) return;
    return submit(
      async () => {
        const body = toCreateRequest(values, lines, method, customer?.id);
        const order = await sendOrder(() => createOrder(body, orderKeys.keyFor(body))).catch((error: unknown) => {
          if (error instanceof ApiError) setLineErrors(lineErrorsOf(error, body.items));
          throw withFormFields(error);
        });
        orderKeys.reset();
        if (handsOver.current) {
          // Khách đứng ở quầy, trả tiền mặt và cầm hàng về luôn: chạy thay ba bước nhân viên vẫn bấm tay ở trang đơn.
          // `quiet`: bước đóng gói không gửi lời mời "tới lấy hàng", vì khách đã cầm hàng rồi
          try {
            for (const to of ["CONFIRMED", "PACKED", "DELIVERED"] as const) await moveOrder(order.code, { to, quiet: true });
            toast.success(`Đã tạo đơn ${order.code} và giao cho khách`);
          } catch {
            toast.warning(`Đã tạo đơn ${order.code} nhưng chưa ghi giao xong. Bấm tiếp các bước ở trang đơn.`);
          }
        } else {
          toast.success(`Đã tạo đơn ${order.code}`);
        }
        onCreated(order.code);
        await refresh();
      },
      // Có người vừa mua mất hàng: tải lại số còn bán được
      (error) => void (!isNetworkError(error) && changeWarehouse(values.warehouseId)),
    );
  };
  // Ô khách và món hàng báo lỗi cùng lúc, khỏi sửa xong chỗ này mới thấy chỗ kia
  const onSubmit = (event: FormEvent) => void handleSubmit(save, () => void areLinesReady())(event);

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} noValidate aria-label="Tạo đơn" className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <Section title="Món hàng">
            <ItemSearch inputRef={searchRef} label="Thêm món vào đơn" warehouseId={warehouseId} showStock onPick={(item) => add(item, false)} onScan={(item) => add(item, true)} />
            {noLines && <p className="mt-1.5 text-[13px] text-buy">Đơn chưa có món nào</p>}
            <Lines lines={lines} errors={lineErrors} quote={quote} onChange={changeLines} onDone={() => searchRef.current?.focus()} />
          </Section>
          <Member customer={customer} onPick={pickCustomer} onClear={() => setCustomer(null)} />
          <Receiver warehouses={warehouses} onWarehouse={(id) => void changeWarehouse(id)} />
        </div>
        <aside className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-3">
          <Section title="Thanh toán">
            <div role="radiogroup" aria-label="Cách thanh toán" className="grid gap-2">
              {options.map(({ method: code, available, reason }) => (
                <ChoiceCard key={code} name="paymentMethod" title={PAYMENT_LABELS[code]} note={available ? NOTES[code] : reason} checked={method === code} disabled={!available} onChange={() => setChosenMethod(code)} />
              ))}
            </div>
            {/* Tính thử là tính cho người đang gọi, tức nhân viên. Mã riêng một nhóm bị từ chối ở đây vẫn có thể dùng được cho khách đã chọn */}
            <TextField
              label="Mã giảm giá"
              className="mt-4"
              maxLength={30}
              error={errors.couponCode?.message ?? (customer ? undefined : couponProblem)}
              hint={customer && couponProblem ? `Tính thử theo khách lẻ thì chưa dùng được: ${couponProblem}. Lúc tạo đơn, mã được xét lại theo khách này` : undefined}
              {...register("couponCode")}
            />
          </Section>
          <Section title="Ghi chú nội bộ">
            <div className="flex flex-col gap-4">
              <TextField label="Khách tới từ đâu" placeholder="Zalo, gọi điện, tại quầy" error={errors.channelNote?.message} {...register("channelNote")} />
              <TextAreaField label="Ghi chú" rows={2} hint="Khách không thấy phần này" error={errors.internalNote?.message} {...register("internalNote")} />
            </div>
          </Section>
          <section aria-label="Tổng tiền" className="flex flex-col gap-3 rounded-lg bg-card p-4">
            {quote ? (
              <OrderMoney totals={quote.totals} className={cn(quoteQuery.isFetching && "opacity-50")} />
            ) : quoteQuery.isLoading ? (
              <p className="text-muted-foreground">Đang tính tiền</p>
            ) : quoteRequest ? null : (
              <p className="text-muted-foreground">{itemsOf(lines).length === 0 ? "Thêm món và số lượng để tính tiền." : fulfillmentType === "PICKUP" ? "Chọn cửa hàng khách tới lấy để tính tiền." : "Chọn nơi giao để tính phí giao hàng."}</p>
            )}
            <FormError>{formError ?? quoteQuery.error?.message}</FormError>
            {/* Ref chỉ để hàm gửi form biết nút nào vừa được bấm; chữ trên nút không đọc nó */}
            {canHandOver && (
              <>
                <Button type="submit" size="lg" disabled={isSubmitting} onClick={() => (handsOver.current = true)}>
                  {isSubmitting ? "Đang tạo đơn" : "Tạo đơn và giao ngay"}
                </Button>
                <p className="-mt-1 text-[13px] text-muted-foreground">Dùng khi khách đã trả tiền mặt và cầm hàng về. Đơn được ghi là đã giao, hàng trừ kho ngay.</p>
              </>
            )}
            <Button type="submit" size="lg" variant={canHandOver ? "plain" : "default"} disabled={isSubmitting} onClick={() => (handsOver.current = false)}>
              {isSubmitting && !canHandOver ? "Đang tạo đơn" : "Tạo đơn"}
            </Button>
          </section>
        </aside>
      </form>
    </FormProvider>
  );
}

const NOTES: Partial<Record<PaymentOption["method"], string>> = {
  COD: "Người giao thu tiền của khách",
  CASH: "Thu khi khách tới lấy hàng",
  BANK_TRANSFER: "Đơn chờ tới khi tiền về. Tạo xong thì trang đơn có nội dung chuyển khoản để gửi khách",
};

function Lines({ lines, errors, quote, onChange, onDone }: { lines: OrderLine[]; errors: Record<number, string>; quote: Quote | null | undefined; onChange: (lines: OrderLine[]) => void; onDone: () => void }) {
  if (lines.length === 0) return null;
  const priced = new Map(quote?.lines.map((line) => [line.variantId, line]));
  return (
    <ul className="mt-3 divide-y border-t">
      {lines.map((line) => {
        const { item, quantity } = line;
        const price = priced.get(item.variantId);
        // Số tồn trong báo giá là của kho online, còn ở đây có thể chọn kho khác, nên chỉ lấy lỗi về cách bán
        const issue = price?.issues.find(({ code }) => code === "BELOW_MIN_QTY" || code === "NOT_MULTIPLE" || code === "DISCONTINUED");
        const error = errors[item.variantId] ?? issue?.message;
        const id = quantityId(item.variantId);
        return (
          <li key={item.variantId} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 py-3 sm:grid-cols-[minmax(0,1fr)_112px_120px_auto] sm:items-start">
            <span>
              <b className="font-medium">{item.sku}</b>
              <span className="block text-[13px] text-muted-foreground">
                {item.productName}
                {item.variantName && `, ${item.variantName}`}
              </span>
              <span className="block text-[13px] text-muted-foreground">Kho này có thể bán {formatNumber(item.available)}</span>
            </span>
            <button type="button" aria-label={`Bỏ ${item.sku} khỏi đơn`} onClick={() => onChange(lines.filter((l) => l !== line))} className="inline-flex size-9 items-center justify-center justify-self-end rounded-md text-muted-foreground hover:bg-muted hover:text-buy sm:order-last">
              <X size={16} />
            </button>
            <span>
              <input
                id={id}
                aria-label={`Số lượng của ${item.sku}`}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-loi` : undefined}
                inputMode="numeric"
                autoComplete="off"
                value={quantity}
                onFocus={(event) => event.currentTarget.select()}
                onChange={(event) => onChange(lines.map((l) => (l === line ? { ...l, quantity: event.target.value } : l)))}
                onKeyDown={(event) => {
                  if (event.key !== "Enter") return;
                  event.preventDefault();
                  onDone();
                }}
                className={cn("h-9 w-28 rounded-md border border-input bg-card px-2.5 text-right text-base tabular-nums md:text-sm", error && "border-buy")}
              />
            </span>
            <span className="text-right tabular-nums">
              {price && parseCount(quantity) ? (
                <>
                  <b className="font-medium">{formatMoney(price.lineTotal)}</b>
                  <span className="block text-[13px] text-muted-foreground">{formatMoney(price.unitPrice)}</span>
                </>
              ) : null}
            </span>
            {error && (
              // Nút bỏ dòng được xếp cuối hàng bằng `order-last`. Dòng báo lỗi cũng phải xếp cuối, không thì nó chen lên trước và đẩy nút xuống hàng riêng
              <span id={`${id}-loi`} className="col-span-full text-[13px] text-buy sm:order-last">
                {error}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Gắn đơn vào tài khoản của khách. Không gắn thì vẫn tạo được, chỉ là khách không thấy đơn trong lịch sử. */
function Member({ customer, onPick, onClear }: { customer: CustomerRow | null; onPick: (customer: CustomerRow) => void; onClear: () => void }) {
  const canSearch = useCan("customer.read");
  if (!canSearch) return null;
  if (!customer) {
    return (
      <Section title="Khách có tài khoản" description="Gắn đơn vào tài khoản để khách thấy trong lịch sử và được giá của nhóm.">
        <CustomerSearch onPick={onPick} />
      </Section>
    );
  }
  return (
    <Section
      title="Khách có tài khoản"
      action={
        <Button variant="plain" size="sm" onClick={onClear}>
          Bỏ khách này
        </Button>
      }
    >
      <p>
        <b className="font-medium">{customer.fullName}</b>
        <span className="block text-[13px] text-muted-foreground">{[customer.email, customer.phone].filter(Boolean).join(", ")}</span>
      </p>
      {customer.groupName && (
        <p className="mt-2 rounded-lg border border-highlight-dark bg-highlight-soft px-3 py-2">
          Khách thuộc nhóm <b>{customer.groupName}</b>. Số tiền ở đây là giá chung, giá của nhóm được áp lúc tạo đơn. Xem lại tổng tiền ở trang đơn rồi hãy báo khách.
        </p>
      )}
    </Section>
  );
}

/** Cùng điều kiện với backend: chưa có địa chỉ thì khách không biết tới đâu, nên không tính là cửa hàng. */
const isPickupStore = (warehouse: Warehouse) => warehouse.allowPickup && warehouse.wardId !== null && warehouse.street !== null;
const placesFor = (type: NewOrderValues["fulfillmentType"], warehouses: Warehouse[]) => (type === "PICKUP" ? warehouses.filter(isPickupStore) : warehouses);
const mainWarehouse = (warehouses: Warehouse[]) => (warehouses.find((w) => w.isDefaultOnline) ?? warehouses.at(0))?.id ?? 0;

function Receiver({ warehouses, onWarehouse }: { warehouses: Warehouse[]; onWarehouse: (id: number) => void }) {
  const { register, setValue, control, formState } = useFormContext<NewOrderValues>();
  const { errors } = formState;
  const [fulfillmentType, address, warehouseId] = useWatch({ control, name: ["fulfillmentType", "shippingAddress", "warehouseId"] });
  const isPickup = fulfillmentType === "PICKUP";
  const places = placesFor(fulfillmentType, warehouses);
  const switchTo = (type: NewOrderValues["fulfillmentType"]) => {
    const allowed = placesFor(type, warehouses);
    if (allowed.some((w) => w.id === warehouseId)) return;
    const next = mainWarehouse(allowed);
    setValue("warehouseId", next);
    if (next) onWarehouse(next);
  };
  return (
    <Section title="Khách và nơi nhận">
      <div className="grid gap-4 sm:grid-cols-2">
        <div role="radiogroup" aria-label="Cách nhận hàng" className="grid gap-2 sm:col-span-2 sm:grid-cols-2">
          <ChoiceCard title="Giao tận nơi" value="DELIVERY" {...register("fulfillmentType", { onChange: () => switchTo("DELIVERY") })} />
          <ChoiceCard title="Lấy tại cửa hàng" value="PICKUP" {...register("fulfillmentType", { onChange: () => switchTo("PICKUP") })} />
        </div>
        <TextField label="Tên khách" autoComplete="off" required error={errors.customerName?.message} {...register("customerName")} />
        <TextField label="Số điện thoại" type="tel" autoComplete="off" required error={errors.customerPhone?.message} {...register("customerPhone")} />
        <TextField label="Email" type="email" autoComplete="off" hint="Có email thì khách tự theo dõi và huỷ đơn được" className="sm:col-span-2" error={errors.customerEmail?.message} {...register("customerEmail")} />
        {!isPickup && (
          <>
            <LocationFields
              provinceId={address.provinceId}
              wardId={address.wardId}
              province={register("shippingAddress.provinceId", { setValueAs: Number, onChange: () => setValue("shippingAddress.wardId", 0) })}
              ward={register("shippingAddress.wardId", { setValueAs: Number })}
              errors={errors.shippingAddress}
            />
            <TextField label="Số nhà, tên đường" autoComplete="off" required className="sm:col-span-2" error={errors.shippingAddress?.street?.message} {...register("shippingAddress.street")} />
          </>
        )}
        <SelectField
          label={isPickup ? "Lấy tại" : "Xuất từ kho"}
          required
          className="sm:col-span-2"
          error={errors.warehouseId?.message}
          hint={isPickup && places.length === 0 ? "Chưa có cửa hàng nào cho khách tới lấy. Vào mục Các kho, bật Khách tới lấy và điền địa chỉ" : undefined}
          value={warehouseId}
          {...register("warehouseId", { setValueAs: Number, onChange: (event) => onWarehouse(Number(event.target.value)) })}
        >
          {places.length === 0 && <option value={0}>Chưa có</option>}
          {places.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </SelectField>
      </div>
    </Section>
  );
}
