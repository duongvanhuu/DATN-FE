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
import type { AdminPayment } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

import { ATTEMPT_STATUS, PAYMENT_LABELS } from "../../labels";
import { usePayments } from "../hooks";
import { type OpenPayment, PaymentButtons, PaymentForm } from "./payment-tools";

const STATUSES = ["PENDING", "REVIEW", "SUCCEEDED", "FAILED", "EXPIRED"] as const;
const PROVIDERS = ["BANK_TRANSFER", "VNPAY", "MOMO", "COD", "CASH"] as const;

const params = { status: parseAsStringLiteral(STATUSES), provider: parseAsStringLiteral(PROVIDERS), page: parseAsInteger.withDefault(1) };

export function PaymentList() {
  const [{ status, provider, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", provider: "cach-tra", page: "trang" } });
  const { data, error, isPlaceholderData } = usePayments({ status: status ?? undefined, provider: provider ?? undefined, page, size: 30 });
  return (
    <>
      <StatusTabs
        label="Tình trạng"
        tabs={[{ value: null, label: "Tất cả" }, ...STATUSES.map((value) => ({ value, label: ATTEMPT_STATUS[value] }))]}
        current={status}
        onChange={(next) => void setFilter({ status: next, page: null })}
      />
      <select
        aria-label="Cách thanh toán"
        value={provider ?? ""}
        onChange={(event) => void setFilter({ provider: params.provider.parse(event.target.value), page: null })}
        className="mb-3 h-10 rounded-md border border-input bg-card px-2.5"
      >
        <option value="">Mọi cách thanh toán</option>
        {PROVIDERS.map((value) => (
          <option key={value} value={value}>
            {PAYMENT_LABELS[value]}
          </option>
        ))}
      </select>
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title="Không có khoản nào khớp" />}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <PaymentTable rows={data.data} />
          <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
        </div>
      )}
    </>
  );
}

function PaymentTable({ rows }: { rows: AdminPayment[] }) {
  const [open, setOpen] = useState<OpenPayment>(null);
  return (
    <Table>
      <thead>
        <tr>
          <th scope="col">Đơn hàng</th>
          <th scope="col">Cách trả</th>
          <th scope="col" className="text-right!">Số tiền</th>
          <th scope="col">Tình trạng</th>
          <th scope="col">Mã gửi đi</th>
          <th scope="col">Mã giao dịch</th>
          <th scope="col">
            <span className="sr-only">Việc cần làm</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((payment) => (
          <Fragment key={payment.id}>
            <tr className="align-top hover:bg-muted/60">
              <td className="whitespace-nowrap">
                <Link href={`/admin/don-hang/${payment.orderCode}`} className="font-medium text-link hover:underline">
                  {payment.orderCode}
                </Link>
                <span className="block text-[13px] text-muted-foreground">{formatDateTime(payment.createdAt)}</span>
              </td>
              <td className="whitespace-nowrap">{PAYMENT_LABELS[payment.provider]}</td>
              <td className="text-right font-medium whitespace-nowrap tabular-nums">{formatMoney(payment.amount)}</td>
              <td className="whitespace-nowrap">
                <span className={cn(payment.status === "SUCCEEDED" && "font-medium text-primary", payment.status === "REVIEW" && "font-medium text-buy")}>{ATTEMPT_STATUS[payment.status]}</span>
                {payment.paidAt && <span className="block text-[13px] text-muted-foreground">{formatDateTime(payment.paidAt)}</span>}
              </td>
              <td className="whitespace-nowrap">{payment.merchantRef}</td>
              <td className="min-w-32 break-words">
                {payment.providerTxnId}
                {payment.responseMessage && <span className="block text-[13px] text-muted-foreground">{payment.responseMessage}</span>}
              </td>
              {/* Thu lúc giao thì ghi nhận bằng nút Đã giao xong của đơn. Khách trả sớm là chuyện hiếm, vào trang đơn mà ghi */}
              <td>{open?.id !== payment.id && payment.provider !== "COD" && payment.provider !== "CASH" && <PaymentButtons payment={payment} onOpen={setOpen} />}</td>
            </tr>
            {open?.id === payment.id && (
              <tr>
                <td colSpan={7}>
                  <PaymentForm payment={payment} work={open.work} onClose={() => setOpen(null)} />
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </Table>
  );
}
