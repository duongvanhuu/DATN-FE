"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState, useTransition } from "react";
import { FormProvider, useForm, useFormContext, useWatch } from "react-hook-form";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import { ConsentField } from "@/features/account/components/consent-field";
import { useAddresses, useCompany, useMe, useSignInAgain } from "@/features/account/hooks";
import { PointBox } from "@/features/promotion/components/point-box";
import type { Address, Cart, CompanyInput, Me, StoreInfo } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { linesToOrder, needsFixing, toItems } from "../cart";
import { type Checkout, checkoutSchema, type CheckoutValues, createOrderKeys, isNetworkError, paymentOptions, type PaymentMethod, sendOrder, toOrderRequest, toQuoteRequest, withFormFields } from "../checkout";
import { clearDraft, loadCoupon, loadDraft, saveCoupon, saveDraft } from "../checkout-draft";
import { cartQuery, placeOrder, setOrderUnsure, useCart, useIsCartChanging, useQuote } from "../hooks";
import { savePlacedOrder, toPlacedOrder } from "../placed-order";
import { CartLines } from "./cart-lines";
import { CartSkeleton } from "./cart-skeleton";
import { CouponBox } from "./coupon-box";
import { InvoiceSection } from "./invoice-section";
import { OrderTotal } from "./order-total";
import { PaymentSection } from "./payment-section";
import { ReceiverSection } from "./receiver-section";

type Store = Pick<StoreInfo, "paymentMethods" | "freeShippingThreshold" | "loyalty">;

/** Giỏ hàng và đặt hàng trên cùng một trang. `suggestions` hiện dưới lời báo khi giỏ trống. */
export function CartCheckout({ signedIn, store, suggestions }: { signedIn: boolean; store: Store; suggestions: ReactNode }) {
  // Giá và tồn kho đổi liên tục nên mỗi lần mở trang đều hỏi lại
  const { data: cart, error, refetch } = useCart({ refetchOnMount: "always" });
  const me = useMe(signedIn);
  const addresses = useAddresses(signedIn);
  const company = useCompany(signedIn);
  const router = useRouter();
  // Mạng chậm thì trang kết quả mở sau vài giây. Trong lúc đó nút phải khoá, không thì khách bấm lần nữa là ra đơn thứ hai
  const [isLeaving, startLeaving] = useTransition();

  if (error && !cart) {
    return (
      <Notice heading="h2" title="Chưa tải được giỏ hàng" action={<Button onClick={() => void refetch()}>Thử lại</Button>}>
        {error.message}
      </Notice>
    );
  }
  // Form chỉ nhận giá trị ban đầu một lần, nên đợi có hồ sơ, địa chỉ, công ty rồi mới mở. Tải hỏng thì cho khách tự điền
  if (!cart || me.isLoading || addresses.isLoading || company.isLoading) return <CartSkeleton />;
  if (cart.items.length === 0) {
    if (isLeaving) return <Notice heading="h2" title="Đặt hàng xong, đang mở đơn của bạn" />;
    return (
      <>
      <Notice
        heading="h2"
        title="Giỏ hàng đang trống"
        action={
          <Link href="/" className={buttonVariants()}>
            Xem hàng
          </Link>
        }
      >
        Bạn có thể tìm theo mã linh kiện, trị số hoặc tên.
      </Notice>
      {suggestions}
      </>
    );
  }
  return (
    <CheckoutForm
      cart={cart}
      me={me.data}
      addresses={addresses.data ?? []}
      company={company.data ?? null}
      store={store}
      isLeaving={isLeaving}
      onPlaced={(code) => startLeaving(() => router.push(`/thanh-toan/ket-qua?don=${encodeURIComponent(code)}`))}
    />
  );
}

function initialValues(me: Me | undefined, addresses: Address[], company: CompanyInput | null): CheckoutValues {
  const saved = addresses.find((address) => address.isDefault) ?? addresses.at(0);
  return {
    fulfillmentType: "DELIVERY",
    customerName: saved?.recipientName ?? me?.fullName ?? "",
    customerPhone: saved?.phone ?? me?.phone ?? "",
    customerEmail: me?.email ?? "",
    shippingAddress: { provinceId: saved?.provinceId ?? 0, wardId: saved?.wardId ?? 0, street: saved?.street ?? "" },
    warehouseId: 0,
    customerNote: "",
    wantsInvoice: false,
    invoice: { companyName: company?.companyName ?? "", taxCode: company?.taxCode ?? "", address: company?.address ?? "", email: company?.email ?? me?.email ?? "" },
    accepted: false,
  };
}

type CheckoutFormProps = { cart: Cart; me: Me | undefined; addresses: Address[]; company: CompanyInput | null; store: Store; isLeaving: boolean; onPlaced: (code: string) => void };

function CheckoutForm({ cart, me, addresses, company, store, isLeaving, onPlaced }: CheckoutFormProps) {
  const queryClient = useQueryClient();
  const owner = me ? String(me.id) : "khach";
  const form = useForm<CheckoutValues, unknown, Checkout>({ resolver: zodResolver(checkoutSchema), defaultValues: { ...initialValues(me, addresses, company), ...loadDraft(owner) } });
  const { handleSubmit, setError, setValue, control, formState } = form;
  const isSending = formState.isSubmitting || isLeaving;
  const { formError, submit } = useApiSubmit(setError);
  const [couponCode, setCouponCode] = useState(() => loadCoupon(owner));
  const [pointsToUse, setPointsToUse] = useState(0);
  const [chosenMethod, setChosenMethod] = useState<PaymentMethod>("COD");
  const [orderKeys] = useState(createOrderKeys);

  const [fulfillmentType, shippingAddress, warehouseId, customerPhone] = useWatch({ control, name: ["fulfillmentType", "shippingAddress", "warehouseId", "customerPhone"] });
  const isPickup = fulfillmentType === "PICKUP";

  // Rời trang rồi thì không còn form nào để giữ
  useEffect(() => () => setOrderUnsure(false), []);
  useEffect(() => saveCoupon(owner, couponCode), [owner, couponCode]);
  useEffect(() => form.subscribe({ formState: { values: true }, callback: ({ values }) => saveDraft(owner, values) }), [form, owner]);

  const lines = linesToOrder(cart.items);
  const items = toItems(lines);
  const quoteRequest = toQuoteRequest(items, { fulfillmentType, shippingAddress, warehouseId }, { couponCode, pointsToUse, customerPhone });
  const isCartChanging = useIsCartChanging();
  const quoteQuery = useQuote(quoteRequest, !isCartChanging);
  // Vừa bỏ chọn địa chỉ thì câu trả lời cũ không còn đúng nữa
  const quote = quoteRequest ? quoteQuery.data : null;
  // Đặt tiếp với tư cách khách vãng lai thì đơn không nằm trong tài khoản, đại lý thì bị tính giá lẻ
  const signInAgain = useSignInAgain();
  const isSignedOut = quoteQuery.error?.code === "SESSION_REVOKED";
  useEffect(() => {
    if (isSignedOut) signInAgain();
  }, [isSignedOut, signInAgain]);
  const isCalculating = isCartChanging || (quoteRequest !== null && quoteQuery.isFetching);

  const options = paymentOptions(quote ?? undefined, store, fulfillmentType);
  const usable = options.filter((option) => option.available).map((option) => option.method);
  // Đổi cách nhận hàng hoặc tăng tiền có thể làm cách đang chọn không dùng được nữa
  const method = usable.includes(chosenMethod) ? chosenMethod : usable.at(0);

  const isFreeShipping = lines.length > 0 && cart.amountToFreeShipping === 0;
  const hasBadLine = lines.some(needsFixing);
  const blocked = lines.length === 0 ? "Chọn ít nhất một món để đặt hàng" : hasBadLine ? "Có món chưa đúng số lượng, sửa trong giỏ rồi đặt tiếp" : null;

  const onSubmit = handleSubmit((checkout) =>
    submit(async () => {
      if (!quote || !method) return;
      const body = toOrderRequest(checkout, items, quote, method);
      const key = orderKeys.keyFor(body);
      setOrderUnsure(true);
      const order = await sendOrder(() => placeOrder(body, key)).catch((error: unknown) => {
        throw withFormFields(error);
      });
      setOrderUnsure(false);
      orderKeys.reset();
      clearDraft();
      savePlacedOrder(toPlacedOrder(order));
      onPlaced(order.code);
      void queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
    }, (error) => {
      // Đơn có thể đã tạo và giỏ đã trống. Tải lại giỏ thì form biến mất, khách không bấm lại được
      if (isNetworkError(error)) return;
      setOrderUnsure(false);
      const { code } = error;
      if (code === "SESSION_REVOKED") return signInAgain();
      // Khách phải đọc và đồng ý lại bản chính sách mới
      if (code === "POLICY_OUTDATED") setValue("accepted", false);
      // Giá, tồn kho, mã giảm giá vừa đổi: tải lại để khách thấy số mới rồi tự quyết định
      void queryClient.invalidateQueries({ queryKey: cartQuery.queryKey });
      void queryClient.invalidateQueries({ queryKey: ["quote"] });
      if (code === "OUT_OF_STOCK") document.getElementById("mon-trong-gio")?.scrollIntoView({ block: "start" });
    }),
  );

  const submitButton = (className: string) => (
    <Button type="submit" form="dat-hang" variant="buy" size="lg" focusableWhenDisabled disabled={isSending || isCalculating || blocked !== null} className={className}>
      {isSending ? "Đang đặt hàng" : "Đặt hàng"}
    </Button>
  );

  return (
    <FormProvider {...form}>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="stack-face min-w-0">
          <div id="mon-trong-gio" className="scroll-mt-3">
            <CartLines cart={cart} showFreeShipping={!isPickup} />
          </div>
          {/* Mã giảm giá có form riêng, HTML không cho lồng form, nên nút Đặt hàng trỏ về đây bằng thuộc tính `form` */}
          <form id="dat-hang" onSubmit={onSubmit} noValidate className="stack-face">
            <ReceiverSection signedIn={me !== undefined} addresses={addresses} freeShippingThreshold={store.freeShippingThreshold} />
            <PaymentSection options={options} value={method} onChange={setChosenMethod}>
              <InvoiceSection />
            </PaymentSection>
          </form>
        </div>
        <aside className="stack-face min-w-0 lg:sticky lg:top-18">
          <CouponBox code={couponCode} onChange={setCouponCode} result={quote?.coupon} subtotal={cart.subtotal} />
          {quote?.points && <PointBox points={quote.points} wanted={pointsToUse} discount={quote.totals.pointsDiscount} rules={store.loyalty} onChange={setPointsToUse} />}
          <section aria-label="Tổng tiền" className="flex flex-col gap-3 p-4">
            <OrderTotal lines={lines} subtotal={cart.subtotal} quote={quote} isPickup={isPickup} isFreeShipping={isFreeShipping} isStale={isCalculating} />
            <Consent />
            <FormError>{formError ?? quoteQuery.error?.message}</FormError>
            {blocked && <p className="text-[13px] text-buy">{blocked}</p>}
            {submitButton("w-full max-lg:hidden")}
            <p className="text-center text-[13px] text-muted-foreground max-lg:hidden">{me ? "Chưa trừ tiền ở bước này." : "Không cần tài khoản. Chưa trừ tiền ở bước này."}</p>
          </section>
        </aside>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-card px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden">
        <p className="flex-1 leading-tight">
          <span className="block text-xs text-muted-foreground">{quote || isPickup || isFreeShipping ? `Tổng ${lines.length} món` : "Tạm tính, chưa gồm phí giao"}</span>
          <b className="text-lg text-buy tabular-nums">{formatMoney(quote?.totals.grandTotal ?? cart.subtotal)}</b>
        </p>
        {submitButton("min-w-40")}
      </div>
    </FormProvider>
  );
}

/** Tách riêng để ô này đăng ký sau các ô phía trên: bấm Đặt hàng khi còn thiếu thì con trỏ nhảy về ô thiếu đầu tiên. */
function Consent() {
  const { register, formState } = useFormContext<CheckoutValues>();
  return <ConsentField error={formState.errors.accepted?.message} {...register("accepted")} />;
}
