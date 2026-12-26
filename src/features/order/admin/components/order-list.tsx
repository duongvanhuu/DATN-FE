"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { useCustomer } from "@/features/account/admin/hooks";
import { useCan } from "@/features/account/hooks";
import { ApiError } from "@/lib/api-client";
import type { AdminOrderRow, BulkItemResult } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { OrderStatus } from "../../components/order-status";
import { ORDER_STATUS, ORDER_STATUSES, type OrderStatus as Status, PAYMENT_LABELS, PAYMENT_STATUS } from "../../labels";
import { moveOrders, useAdminOrders, useOrderCount, useRefreshAdmin } from "../hooks";
import { BULK_STEPS, FLAGS } from "../order-flow";

const METHODS = ["COD", "CASH", "BANK_TRANSFER", "VNPAY", "MOMO"] as const;
const PAYMENT_STATUSES = ["UNPAID", "PAID", "PARTIALLY_REFUNDED", "REFUNDED"] as const;
const FLAG_KEYS = ["CANCEL_REQUESTED", "DELIVERY_PROBLEM", "NEEDS_REFUND", "PAYMENT_REVIEW", "NEEDS_INVOICE"] as const;

const params = {
  q: parseAsString.withDefault(""),
  status: parseAsStringLiteral(ORDER_STATUSES),
  paymentMethod: parseAsStringLiteral(METHODS),
  paymentStatus: parseAsStringLiteral(PAYMENT_STATUSES),
  flag: parseAsStringLiteral(FLAG_KEYS),
  customerId: parseAsInteger,
  from: parseAsString,
  to: parseAsString,
  page: parseAsInteger.withDefault(1),
};
const urlKeys = { status: "trang-thai", paymentMethod: "cach-tra", paymentStatus: "tien", flag: "viec", customerId: "khach", from: "tu", to: "den", page: "trang" };

const TABS = [null, "PENDING", "CONFIRMED", "PACKED", "SHIPPING", "DELIVERED", "COMPLETED", "PENDING_PAYMENT", "CANCELLED", "RETURNED"] as const;

const SELECT = "h-10 rounded-md border border-input bg-card px-2.5";

export function OrderList() {
  const canProcess = useCan("order.process");
  const [filter, setFilter] = useQueryStates(params, { history: "push", urlKeys });
  const { data: customer } = useCustomer(filter.customerId);
  const [selected, setSelected] = useState<string[]>([]);
  const [failures, setFailures] = useState<BulkItemResult[]>([]);
  const change = (patch: Partial<typeof filter>) => {
    setSelected([]);
    setFailures([]);
    void setFilter({ page: null, ...patch });
  };

  const { data, error, isPlaceholderData } = useAdminOrders({
    q: filter.q || undefined,
    status: filter.status ?? undefined,
    paymentMethod: filter.paymentMethod ?? undefined,
    paymentStatus: filter.paymentStatus ?? undefined,
    flag: filter.flag ?? undefined,
    customerId: filter.customerId ?? undefined,
    from: filter.from ?? undefined,
    to: filter.to ?? undefined,
    page: filter.page,
    size: 30,
  });
  // Ba trạng thái cửa hàng phải làm gì đó thì hiện số đơn ngay trên tab
  const counts: Partial<Record<Status, number>> = { PENDING: useOrderCount({ status: "PENDING" }), CONFIRMED: useOrderCount({ status: "CONFIRMED" }), PACKED: useOrderCount({ status: "PACKED" }) };
  const cancelRequests = useOrderCount({ flag: "CANCEL_REQUESTED" });

  const rows = data?.data ?? [];
  const picked = rows.filter((row) => selected.includes(row.code));
  const isFiltered = Boolean(filter.q || filter.paymentMethod || filter.paymentStatus || filter.flag || filter.customerId || filter.from || filter.to);

  return (
    <>
      <StatusTabs
        label="Trạng thái đơn"
        tabs={TABS.map((value) => ({ value, label: value ? ORDER_STATUS[value] : "Tất cả", count: value ? counts[value] : undefined }))}
        current={filter.status}
        onChange={(status) => change({ status })}
      />
      {cancelRequests ? (
        <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-highlight-dark bg-highlight-soft px-3 py-2">
          <b>{formatNumber(cancelRequests)} khách đang xin huỷ đơn</b>
          {filter.flag !== "CANCEL_REQUESTED" && (
            <Button variant="link" size="inline" onClick={() => change({ ...EMPTY, flag: "CANCEL_REQUESTED" })}>
              Xem các đơn này
            </Button>
          )}
        </p>
      ) : null}
      {filter.customerId !== null && (
        <p className="mb-3 rounded-lg bg-primary-soft px-3 py-2">
          Chỉ hiện đơn của{" "}
          <Link href={`/admin/khach-hang/${filter.customerId}`} className="font-medium text-link hover:underline">
            {customer?.fullName ?? `khách số ${filter.customerId}`}
          </Link>
          , đặt khi đã đăng nhập.
        </p>
      )}
      <form
        className="mb-3 flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          change({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() });
        }}
      >
        <input key={filter.q} name="q" type="search" defaultValue={filter.q} placeholder="Mã đơn, số điện thoại, tên khách" aria-label="Tìm đơn" className={cn(SELECT, "min-w-0 flex-[1_1_240px]")} />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
        <select aria-label="Cách thanh toán" value={filter.paymentMethod ?? ""} onChange={(e) => change({ paymentMethod: params.paymentMethod.parse(e.target.value) })} className={SELECT}>
          <option value="">Mọi cách thanh toán</option>
          {METHODS.map((method) => (
            <option key={method} value={method}>
              {PAYMENT_LABELS[method]}
            </option>
          ))}
        </select>
        <select aria-label="Tình trạng tiền" value={filter.paymentStatus ?? ""} onChange={(e) => change({ paymentStatus: params.paymentStatus.parse(e.target.value) })} className={SELECT}>
          <option value="">Đã trả hay chưa</option>
          {PAYMENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {PAYMENT_STATUS[status]}
            </option>
          ))}
        </select>
        <select aria-label="Việc cần chú ý" value={filter.flag ?? ""} onChange={(e) => change({ flag: params.flag.parse(e.target.value) })} className={SELECT}>
          <option value="">Mọi đơn</option>
          {FLAG_KEYS.map((flag) => (
            <option key={flag} value={flag}>
              {FLAGS[flag]}
            </option>
          ))}
        </select>
        <span className="flex flex-wrap items-center gap-1.5">
          <input type="date" aria-label="Đặt từ ngày" value={filter.from ?? ""} max={filter.to ?? undefined} onChange={(e) => change({ from: e.target.value || null })} className={SELECT} />
          tới
          <input type="date" aria-label="Đặt tới ngày" value={filter.to ?? ""} min={filter.from ?? undefined} onChange={(e) => change({ to: e.target.value || null })} className={SELECT} />
        </span>
        {isFiltered && (
          <Button variant="link" size="inline" onClick={() => change(EMPTY)}>
            Bỏ lọc
          </Button>
        )}
      </form>
      <FormError className="mb-3">{error?.message}</FormError>
      {picked.length > 0 && <BulkBar rows={picked} canProcess={canProcess} onFailures={setFailures} onClear={() => setSelected([])} />}
      {failures.length > 0 && (
        <div role="alert" className="mb-3 rounded-lg bg-buy-soft px-3 py-2 text-buy-dark">
          {failures.length} đơn chưa làm được:
          <ul className="list-inside list-disc">
            {failures.map(({ key, message }) => (
              <li key={key}>
                {key}: {message}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data && rows.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={isFiltered || filter.status ? "Không có đơn nào khớp" : "Chưa có đơn hàng nào"}>
          {!isFiltered && !filter.status && "Khách đặt hàng xong thì đơn hiện ở đây."}
        </EmptyList>
      )}
      {data && rows.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <OrderTable rows={rows} selected={selected} onSelect={setSelected} />
          <Pager
            meta={data.meta}
            onPage={(page) => {
              setSelected([]);
              void setFilter({ page });
            }}
          />
        </div>
      )}
    </>
  );
}

const EMPTY = { q: "", status: null, paymentMethod: null, paymentStatus: null, flag: null, customerId: null, from: null, to: null } as const;

function OrderTable({ rows, selected, onSelect }: { rows: AdminOrderRow[]; selected: string[]; onSelect: (codes: string[]) => void }) {
  const isAll = rows.every((row) => selected.includes(row.code));
  const showWarehouse = new Set(rows.map((row) => row.warehouseCode)).size > 1;
  return (
    <Table>
      <thead>
        <tr>
          <th scope="col" className="w-8">
            <input type="checkbox" aria-label="Chọn mọi đơn trên trang này" checked={isAll} onChange={() => onSelect(isAll ? [] : rows.map((row) => row.code))} className="size-4 accent-primary" />
          </th>
          <th scope="col">Mã đơn</th>
          <th scope="col">Khách</th>
          <th scope="col">Trạng thái</th>
          <th scope="col" className="text-right!">Số món</th>
          <th scope="col" className="text-right!">Tổng tiền</th>
          <th scope="col">Thanh toán</th>
          {showWarehouse && <th scope="col">Kho</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.code} className="align-top hover:bg-muted/60">
            <td>
              <input
                type="checkbox"
                aria-label={`Chọn ${row.code}`}
                checked={selected.includes(row.code)}
                onChange={() => onSelect(selected.includes(row.code) ? selected.filter((code) => code !== row.code) : [...selected, row.code])}
                className="mt-0.5 size-4 accent-primary"
              />
            </td>
            <td className="whitespace-nowrap">
              <Link href={`/admin/don-hang/${row.code}`} className="font-medium text-link hover:underline">
                {row.code}
              </Link>
              <span className="block text-[13px] text-muted-foreground">{formatDateTime(row.placedAt)}</span>
            </td>
            <td className="min-w-36">
              {row.customerName}
              <span className="block text-[13px] text-muted-foreground">{row.customerPhone}</span>
            </td>
            <td>
              <OrderStatus status={row.status} />
              {row.flags.map((flag) => (
                <span key={flag} className="mt-1 block text-[13px] font-medium whitespace-nowrap text-buy">
                  {FLAGS[flag]}
                </span>
              ))}
            </td>
            <td className="text-right tabular-nums">{formatNumber(row.itemCount)}</td>
            <td className="text-right font-medium whitespace-nowrap tabular-nums">{formatMoney(row.grandTotal)}</td>
            <td className="whitespace-nowrap">
              {PAYMENT_LABELS[row.paymentMethod]}
              <span className={cn("block text-[13px]", row.paymentStatus === "PAID" ? "text-primary" : "text-muted-foreground")}>{PAYMENT_STATUS[row.paymentStatus]}</span>
            </td>
            {showWarehouse && <td className="whitespace-nowrap">{row.warehouseCode}</td>}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/** Mỗi nút chỉ gửi những đơn đang ở đúng bước đó, và ghi rõ là bao nhiêu đơn. */
function BulkBar({ rows, canProcess, onFailures, onClear }: { rows: AdminOrderRow[]; canProcess: boolean; onFailures: (failures: BulkItemResult[]) => void; onClear: () => void }) {
  const refresh = useRefreshAdmin();
  const [isBusy, setBusy] = useState(false);
  const run = async ({ from, to, done }: (typeof BULK_STEPS)[number]) => {
    setBusy(true);
    try {
      const { succeeded, results } = await moveOrders({ to, codes: rows.filter((row) => row.status === from).map((row) => row.code) });
      if (succeeded > 0) toast.success(`${done} ${succeeded} đơn`);
      onFailures(results.filter((result) => !result.success));
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      toast.error(error.message);
    }
    await refresh();
    setBusy(false);
  };
  return (
    <div className="sticky top-0 z-10 mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-primary bg-primary-soft px-3 py-2">
      <b>Đã chọn {rows.length} đơn</b>
      {canProcess &&
        BULK_STEPS.map((step) => {
          const count = rows.filter((row) => row.status === step.from).length;
          return count > 0 ? (
            <Button key={step.to} size="sm" disabled={isBusy} onClick={() => void run(step)}>
              {step.label} {count} đơn
            </Button>
          ) : null;
        })}
      <Link href={`/admin/don-hang/in-phieu?ma=${rows.map((row) => row.code).join(",")}`} className={buttonVariants({ variant: "plain", size: "sm" })}>
        In phiếu đóng gói
      </Link>
      <Button variant="link" size="inline" className="ml-auto" onClick={onClear}>
        Bỏ chọn
      </Button>
    </div>
  );
}
