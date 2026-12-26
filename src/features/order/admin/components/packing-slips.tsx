"use client";

import { useQueries, useQuery } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import { lookupItems, useWarehouses } from "@/features/inventory/admin/hooks";
import type { ApiError } from "@/lib/api-client";
import type { AdminOrder, StockItem } from "@/lib/api-types";
import { formatDateTime, formatNumber } from "@/lib/format";

import { adminOrderQuery } from "../hooks";
import { slipMoney } from "../order-flow";

/** Mỗi đơn một trang giấy. Trình duyệt lo việc in, trang này chỉ dựng nội dung. */
export function PackingSlips({ codes }: { codes: string[] }) {
  const orders = useQueries({ queries: codes.map(adminOrderQuery) });
  const failed = orders.find((order) => order.error)?.error;
  const isLoading = orders.some((order) => order.isLoading);
  if (codes.length === 0) return <Notice heading="h2" title="Chưa chọn đơn nào">Tích các đơn cần in ở danh sách đơn hàng trước.</Notice>;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-3 print:hidden">
        <Button disabled={isLoading} onClick={() => window.print()}>
          In {codes.length} phiếu
        </Button>
        <span className="text-muted-foreground">Mỗi đơn một trang, vừa giấy A5 và A4.</span>
      </div>
      <FormError className="mb-3 print:hidden">{failed?.message}</FormError>
      <div className="flex flex-col gap-4 print:block">
        {orders.map(({ data, isLoading: isWaiting }, i) => (data ? <Slip key={data.code} order={data} /> : isWaiting && <div key={codes[i]} className="h-96 animate-pulse rounded-lg bg-card" />))}
      </div>
    </>
  );
}

function Slip({ order }: { order: AdminOrder }) {
  const warehouse = useWarehouses().data?.find((w) => w.id === order.warehouseId);
  // Kệ nằm ở kho xuất hàng của đơn. Không hỏi được thì phiếu vẫn in ra, chỉ thiếu cột kệ
  const shelves = useQuery<StockItem[], ApiError>({
    queryKey: ["admin", "inventory", "lookup", order.code, order.warehouseId],
    queryFn: () =>
      lookupItems(
        order.items.map((item) => item.sku),
        order.warehouseId,
      ),
  });
  const shelfOf = new Map(shelves.data?.map((item) => [item.variantId, item.binLocation]));
  const isPickup = order.fulfillmentType === "PICKUP";
  return (
    <article className="mx-auto w-full max-w-[720px] break-after-page rounded-lg bg-card p-6 last:break-after-auto print:max-w-none print:rounded-none print:p-0">
      <header className="flex items-start justify-between gap-4 border-l-4 border-highlight pl-3">
        <div>
          <p className="text-[13px] text-muted-foreground">Phiếu đóng gói, {warehouse?.name}</p>
          <h2 className="text-xl font-bold">{order.code}</h2>
          <p className="text-[13px] text-muted-foreground">Đặt lúc {formatDateTime(order.placedAt)}</p>
        </div>
        {/* Quét vào ô tìm đơn là ra đúng đơn này */}
        <QRCodeSVG value={order.code} size={76} title={order.code} />
      </header>
      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] print:grid-cols-[minmax(0,1fr)_auto]">
        <p>
          <span className="block text-[13px] text-muted-foreground">{isPickup ? "Khách tới lấy" : "Giao cho"}</span>
          <b>{order.customerName}</b>, {order.customerPhone}
          {order.shipAddressText && <span className="block">{order.shipAddressText}</span>}
        </p>
        <p className="border px-4 py-2 sm:text-right print:text-right">
          <span className="block text-[13px] text-muted-foreground">Thu của khách</span>
          <b className="text-xl tabular-nums">{slipMoney(order)}</b>
        </p>
      </div>
      {order.customerNote && (
        <p className="mt-3">
          <span className="text-[13px] text-muted-foreground">Khách nhắn: </span>
          {order.customerNote}
        </p>
      )}
      <table className="mt-4 w-full border-collapse text-left [&_td]:border-t [&_td]:py-2 [&_td]:pr-3 [&_th]:pr-3 [&_th]:pb-1.5 [&_th]:text-[13px] [&_th]:font-medium [&_th]:text-muted-foreground">
        <thead>
          <tr>
            <th scope="col" className="w-7">
              <span className="sr-only">Đã lấy</span>
            </th>
            <th scope="col">Hàng</th>
            <th scope="col">Kệ</th>
            <th scope="col" className="pr-0! text-right">Số lượng</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id} className="break-inside-avoid align-top">
              <td>
                <span aria-hidden="true" className="mt-0.5 block size-4 border border-foreground" />
              </td>
              <td>
                <b className="font-medium">{item.sku}</b>
                <span className="block text-[13px]">
                  {item.productName}
                  {item.variantName && `, ${item.variantName}`}
                </span>
              </td>
              <td className="whitespace-nowrap">{shelfOf.get(item.variantId)}</td>
              <td className="pr-0! text-right whitespace-nowrap">
                <b className="text-base tabular-nums">{formatNumber(item.quantity)}</b> {item.unit.toLowerCase()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
