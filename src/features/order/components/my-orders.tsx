"use client";

import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";

import { buttonVariants } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { FormError } from "@/components/ui/text-field";
import type { OrderSummary } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

import { useMyOrders } from "../hooks";
import { ORDER_STATUS, ORDER_STATUSES, PAYMENT_STATUS } from "../labels";
import { OrderStatus } from "./order-status";

const params = { status: parseAsStringLiteral(ORDER_STATUSES), page: parseAsInteger.withDefault(1) };
const TABS = [{ value: null, label: "Tất cả" }, ...ORDER_STATUSES.map((value) => ({ value, label: ORDER_STATUS[value] }))];

export function MyOrders() {
  const [{ status, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useMyOrders({ status: status ?? undefined, page, size: 10 });
  return (
    <>
      <div className="stack-face">
        <StatusTabs label="Trạng thái đơn" className="mb-0" tabs={TABS} current={status} onChange={(next) => void setFilter({ status: next, page: null })} />
        {error && <FormError className="m-3">{error.message}</FormError>}
        {!data && !error && <div className="h-96 animate-pulse" />}
        {data?.data.length === 0 && (
          <EmptyList
            meta={data.meta}
            onFirstPage={() => void setFilter({ page: null })}
            title={status ? "Không có đơn nào ở bước này" : "Bạn chưa có đơn hàng nào"}
            action={
              !status && (
                <Link href="/" className={buttonVariants()}>
                  Xem hàng
                </Link>
              )
            }
          >
            {!status && "Đơn đặt lúc chưa đăng nhập thì xem bằng đường dẫn trong email, hoặc ở trang Tra cứu đơn."}
          </EmptyList>
        )}
        {data && data.data.length > 0 && (
          <ul className={cn("divide-y", isPlaceholderData && "opacity-60")}>
            {data.data.map((order) => (
              <OrderRow key={order.code} order={order} />
            ))}
          </ul>
        )}
      </div>
      {data && data.data.length > 0 && <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />}
    </>
  );
}

function OrderRow({ order }: { order: OrderSummary }) {
  return (
    <li>
      <Link href={`/tai-khoan/don-hang/${order.code}`} className="flex gap-3 p-3 hover:bg-primary-soft md:p-4">
        {order.firstItemImageUrl ? (
          <Image src={order.firstItemImageUrl} alt="" width={72} height={72} className="size-16 shrink-0 rounded-md border bg-card object-cover md:size-18" />
        ) : (
          <span className="size-16 shrink-0 rounded-md bg-muted md:size-18" />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <b>{order.code}</b>
            <OrderStatus status={order.status} />
          </span>
          <span className="mt-1 line-clamp-1">
            {order.firstItemName}
            {order.itemCount > 1 && ` và ${order.itemCount - 1} món khác`}
          </span>
          <span className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="text-[13px] text-muted-foreground">
              {formatDateTime(order.placedAt)}, {PAYMENT_STATUS[order.paymentStatus].toLowerCase()}
            </span>
            <b className="text-buy tabular-nums">{formatMoney(order.grandTotal)}</b>
          </span>
        </span>
      </Link>
    </li>
  );
}
