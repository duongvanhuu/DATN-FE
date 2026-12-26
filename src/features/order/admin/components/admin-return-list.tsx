"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";

import { Button } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { Return } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { ReturnBadge } from "../../components/return-list";
import { RETURN_REASON, RETURN_STATUS, RETURN_STATUSES, type ReturnStatus } from "../../returns";
import { useAdminReturns, useReturnCount } from "../hooks";

const params = { q: parseAsString.withDefault(""), status: parseAsStringLiteral(RETURN_STATUSES), page: parseAsInteger.withDefault(1) };

export function AdminReturnList() {
  const [{ q, status, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useAdminReturns({ q: q || undefined, status: status ?? undefined, page, size: 30 });
  const counts: Partial<Record<ReturnStatus, number>> = { REQUESTED: useReturnCount({ status: "REQUESTED" }), APPROVED: useReturnCount({ status: "APPROVED" }), RECEIVED: useReturnCount({ status: "RECEIVED" }) };
  return (
    <>
      <StatusTabs
        label="Trạng thái yêu cầu"
        tabs={[{ value: null, label: "Tất cả" }, ...RETURN_STATUSES.map((value) => ({ value, label: RETURN_STATUS[value], count: counts[value] }))]}
        current={status}
        onChange={(next) => void setFilter({ status: next, page: null })}
      />
      <form
        className="mb-3 flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          // Mã trên gói hàng là duy nhất, nên tìm trong mọi trạng thái chứ không chỉ tab đang mở
          void setFilter({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() || null, status: null, page: null });
        }}
      >
        <input
          key={q}
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Mã TH… trên gói hàng, mã đơn, số điện thoại"
          aria-label="Tìm yêu cầu trả hàng"
          className="h-10 max-w-md min-w-0 flex-[1_1_240px] rounded-md border border-input bg-card px-2.5"
        />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={q || status ? "Không có yêu cầu nào khớp" : "Chưa có ai xin trả hàng"}>
          {!q && !status && "Khách gửi yêu cầu ở trang đơn hàng, trong thời gian được trả."}
        </EmptyList>
      )}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <ReturnTable rows={data.data} />
          <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
        </div>
      )}
    </>
  );
}

const ReturnTable = ({ rows }: { rows: Return[] }) => (
  <Table>
    <thead>
      <tr>
        <th scope="col">Mã yêu cầu</th>
        <th scope="col">Đơn hàng</th>
        <th scope="col">Khách</th>
        <th scope="col">Hàng xin trả</th>
        <th scope="col">Lý do</th>
        <th scope="col">Trạng thái</th>
        <th scope="col" className="text-right!">Phải hoàn</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(({ code, createdAt, orderCode, customerName, customerPhone, items, reason, status, refundAmount }) => (
        <tr key={code} className="align-top hover:bg-muted/60">
          <td className="whitespace-nowrap">
            <Link href={`/admin/tra-hang/${code}`} className="font-medium text-link hover:underline">
              {code}
            </Link>
            <span className="block text-[13px] text-muted-foreground">{formatDateTime(createdAt)}</span>
          </td>
          <td className="whitespace-nowrap">
            <Link href={`/admin/don-hang/${orderCode}`} className="text-link hover:underline">
              {orderCode}
            </Link>
          </td>
          <td className="min-w-36">
            {customerName}
            <span className="block text-[13px] text-muted-foreground">{customerPhone}</span>
          </td>
          <td className="min-w-48">
            {formatNumber(items[0].quantity)} x {items[0].productName}
            {items.length > 1 && <span className="block text-[13px] text-muted-foreground">và {items.length - 1} món khác</span>}
          </td>
          <td className="min-w-32">{RETURN_REASON[reason]}</td>
          <td>
            <ReturnBadge status={status} />
          </td>
          <td className="text-right font-medium whitespace-nowrap tabular-nums">{refundAmount > 0 && formatMoney(refundAmount)}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);
