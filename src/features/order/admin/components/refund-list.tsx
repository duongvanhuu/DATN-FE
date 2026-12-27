"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";
import { Fragment, useState } from "react";

import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { Refund } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { useKeepFocus } from "@/lib/use-keep-focus";

import { useOrderCount, useRefunds } from "../hooks";
import { REFUND_STATUS, REFUND_STATUSES } from "../refund-work";
import { type OpenRefund, RefundButtons, refundMethod, RefundWorkForm } from "./refund-tools";

const params = { status: parseAsStringLiteral(REFUND_STATUSES), page: parseAsInteger.withDefault(1) };

export function RefundList() {
  const [{ status, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useRefunds({ status: status ?? undefined, page, size: 30 });
  const waiting = useOrderCount({ flag: "NEEDS_REFUND" });
  // Hoàn xong hay bỏ lệnh thì các nút của dòng đó biến mất, có khi cả dòng rời khỏi bộ lọc: danh sách nhận lại tiêu điểm
  const list = useKeepFocus<HTMLDivElement>(data?.data.map((refund) => `${refund.id} ${refund.status}`).join());
  return (
    <>
      <StatusTabs
        label="Tình trạng"
        tabs={[{ value: null, label: "Tất cả" }, ...REFUND_STATUSES.map((value) => ({ value, label: REFUND_STATUS[value] }))]}
        current={status}
        onChange={(next) => void setFilter({ status: next, page: null })}
      />
      {waiting ? (
        <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-highlight-dark bg-highlight-soft px-3 py-2">
          <b>{formatNumber(waiting)} đơn đang giữ tiền phải hoàn cho khách</b>
          <Link href="/admin/don-hang?viec=NEEDS_REFUND" className="text-link hover:underline">
            Xem các đơn này
          </Link>
        </p>
      ) : null}
      <FormError className="mb-3">{error?.message}</FormError>
      <div ref={list} tabIndex={-1} className="outline-none">
        {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
        {data?.data.length === 0 && (
          <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={status ? "Không có lệnh hoàn nào khớp" : "Chưa hoàn tiền lần nào"}>
            {!status && "Lệnh hoàn được tạo ở trang của từng đơn."}
          </EmptyList>
        )}
        {data && data.data.length > 0 && (
          <div className={cn(isPlaceholderData && "opacity-60")}>
            <RefundTable rows={data.data} />
            <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
          </div>
        )}
      </div>
    </>
  );
}

function RefundTable({ rows }: { rows: Refund[] }) {
  const [open, setOpen] = useState<OpenRefund>(null);
  const [closed, setClosed] = useState<OpenRefund>(null);
  const close = () => {
    setClosed(open);
    setOpen(null);
  };
  return (
    <Table>
      <thead>
        <tr>
          <th scope="col">Đơn hàng</th>
          <th scope="col" className="text-right!">Số tiền</th>
          <th scope="col">Cách hoàn</th>
          <th scope="col">Tình trạng</th>
          <th scope="col">Lý do</th>
          <th scope="col">Mã giao dịch</th>
          <th scope="col">
            <span className="sr-only">Việc cần làm</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((refund) => (
          <Fragment key={refund.id}>
            <tr className="align-top hover:bg-muted/60">
              <td className="whitespace-nowrap">
                <Link href={`/admin/don-hang/${refund.orderCode}`} className="font-medium text-link hover:underline">
                  {refund.orderCode}
                </Link>
                <span className="block text-[13px] text-muted-foreground">{formatDateTime(refund.createdAt)}</span>
              </td>
              <td className="text-right font-medium whitespace-nowrap tabular-nums">{formatMoney(refund.amount)}</td>
              <td className="whitespace-nowrap">{refundMethod(refund)}</td>
              <td className="whitespace-nowrap">
                <RefundStatus status={refund.status} />
                {refund.completedAt && <span className="block text-[13px] text-muted-foreground">{formatDateTime(refund.completedAt)}</span>}
              </td>
              <td className="min-w-40 break-words">
                {refund.reason}
                {refund.createdBy && <span className="block text-[13px] text-muted-foreground">{refund.createdBy}</span>}
              </td>
              <td className="min-w-32 break-words">
                {refund.reference}
                {refund.responseMessage && <span className="block text-[13px] text-muted-foreground">{refund.responseMessage}</span>}
              </td>
              <td>{open?.id !== refund.id && <RefundButtons refund={refund} returnTo={closed?.id === refund.id ? closed.work : undefined} onOpen={setOpen} />}</td>
            </tr>
            {open?.id === refund.id && (
              <tr>
                <td colSpan={7}>
                  <RefundWorkForm refund={refund} work={open.work} onClose={close} />
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </Table>
  );
}

export const RefundStatus = ({ status }: { status: Refund["status"] }) => (
  <span className={cn("font-medium", status === "SUCCEEDED" && "text-primary", status === "FAILED" && "text-buy")}>{REFUND_STATUS[status]}</span>
);
