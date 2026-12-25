import Image from "next/image";

import { Section } from "@/features/account/components/section";
import type { Order } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

/** Tóm tắt đơn đã đặt: món gì, giao tới đâu, bao nhiêu tiền. Giá là giá lúc đặt, không đổi theo sản phẩm. */
export function OrderSummary({ order }: { order: Order }) {
  const { totals } = order;
  const money: [string, number][] = [
    ["Tạm tính", totals.subtotal],
    ["Mã giảm giá", -totals.couponDiscount],
    ["Điểm tích luỹ", -totals.pointsDiscount],
    ["Phí giao hàng", totals.shippingFee],
    ["Giảm phí giao hàng", -totals.shippingDiscount],
  ];
  return (
    <Section title={`Đơn ${order.code}`}>
      <ul className="divide-y">
        {order.items.map((item) => (
          <li key={item.id} className="flex gap-3 py-2.5 first:pt-0">
            {item.imageUrl ? (
              <Image src={item.imageUrl} alt="" width={52} height={52} className="size-13 shrink-0 rounded-md border object-cover" />
            ) : (
              <span className="size-13 shrink-0 rounded-md bg-muted" />
            )}
            <span className="min-w-0 flex-1">
              <span className="line-clamp-2">{item.productName}</span>
              <span className="text-[13px] text-muted-foreground">
                {item.variantName && `${item.variantName}, `}
                {formatNumber(item.quantity)} {item.unit.toLowerCase()} x {formatMoney(item.unitPrice)}
              </span>
            </span>
            <span className="tabular-nums">{formatMoney(item.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-1 flex flex-col gap-2 border-t pt-3 tabular-nums">
        {money
          .filter(([label, amount]) => amount !== 0 || label === "Tạm tính")
          .map(([label, amount]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt>{label}</dt>
              <dd className={amount < 0 ? "text-primary" : undefined}>{amount < 0 ? `−${formatMoney(-amount)}` : formatMoney(amount)}</dd>
            </div>
          ))}
        <div className="flex justify-between gap-3 border-t pt-2.5 text-base font-bold">
          <dt>Tổng tiền</dt>
          <dd className="text-buy">{formatMoney(totals.grandTotal)}</dd>
        </div>
      </dl>
      <p className="mt-3 border-t pt-3 text-[13px] text-muted-foreground">
        {order.customerName}, {order.customerPhone}
        <br />
        {order.shipAddressText ?? "Tới cửa hàng lấy"}
      </p>
    </Section>
  );
}
