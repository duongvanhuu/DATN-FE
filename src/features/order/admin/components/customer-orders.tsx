"use client";

import { cn } from "cn";
import Link from "next/link";
import { useState } from "react";

import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { OrderStatus } from "../../components/order-status";
import { PAYMENT_LABELS, PAYMENT_STATUS } from "../../labels";
import { useAdminOrders } from "../hooks";

/** Đơn của một khách, trên trang của khách đó. Muốn lọc thêm thì mở trang Đơn hàng. */
export function CustomerOrders({ customerId }: { customerId: number }) {
  return useCan("order.read") ? <Orders customerId={customerId} /> : null;
}

function Orders({ customerId }: { customerId: number }) {
  const [page, setPage] = useState(1);
  const { data, error, isPlaceholderData } = useAdminOrders({ customerId, page, size: 10 });
  if (error && !data) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-64 animate-pulse rounded-lg bg-card" />;
  if (data.data.length === 0) return <p className="rounded-lg bg-card p-4 text-muted-foreground">Khách chưa đặt đơn nào khi đăng nhập.</p>;
  return (
    <section aria-label="Đơn hàng" className={cn(isPlaceholderData && "opacity-60")}>
      <Table>
        <thead>
          <tr>
            <th scope="col">Đơn hàng</th>
            <th scope="col">Trạng thái</th>
            <th scope="col" className="text-right!">Số món</th>
            <th scope="col" className="text-right!">Tổng tiền</th>
            <th scope="col">Thanh toán</th>
          </tr>
        </thead>
        <tbody>
          {data.data.map(({ code, placedAt, status, itemCount, grandTotal, paymentMethod, paymentStatus }) => (
            <tr key={code} className="align-top">
              <td className="whitespace-nowrap">
                <Link href={`/admin/don-hang/${code}`} className="font-medium text-link hover:underline">
                  {code}
                </Link>
                <span className="block text-[13px] text-muted-foreground">{formatDateTime(placedAt)}</span>
              </td>
              <td>
                <OrderStatus status={status} />
              </td>
              <td className="text-right tabular-nums">{formatNumber(itemCount)}</td>
              <td className="text-right font-medium whitespace-nowrap tabular-nums">{formatMoney(grandTotal)}</td>
              <td className="whitespace-nowrap">
                {PAYMENT_LABELS[paymentMethod]}
                <span className="block text-[13px] text-muted-foreground">{PAYMENT_STATUS[paymentStatus]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pager meta={data.meta} onPage={setPage} />
      <Link href={`/admin/don-hang?khach=${customerId}`} className="mt-2 inline-block text-link hover:underline">
        Lọc ở trang Đơn hàng
      </Link>
    </section>
  );
}
