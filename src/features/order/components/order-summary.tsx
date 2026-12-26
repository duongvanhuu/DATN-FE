import { cn } from "cn";
import Image from "next/image";

import { Section } from "@/features/account/components/section";
import type { InvoiceInfo, Order, Totals } from "@/lib/api-types";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

/** Tóm tắt đơn đã đặt: món gì, giao tới đâu, bao nhiêu tiền. Giá là giá lúc đặt, không đổi theo sản phẩm. */
export function OrderSummary({ order, title = `Đơn ${order.code}` }: { order: Order; title?: string }) {
  return (
    <Section title={title}>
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
      <OrderMoney totals={order.totals} className="mt-1 border-t pt-3" />
      <p className="mt-3 border-t pt-3 text-[13px] text-muted-foreground">
        {order.customerName}, {order.customerPhone}
        <br />
        {order.shipAddressText ?? (order.pickupLocation ? `Tới lấy tại ${order.pickupLocation.name}, ${order.pickupLocation.address}` : "Tới cửa hàng lấy")}
      </p>
      {order.invoice && <OrderInvoice invoice={order.invoice} isCancelled={order.status === "CANCELLED"} />}
    </Section>
  );
}

function OrderInvoice({ invoice, isCancelled }: { invoice: InvoiceInfo; isCancelled: boolean }) {
  const { companyName, taxCode, address, email, invoiceNo, issuedAt } = invoice;
  return (
    <div className="mt-3 border-t pt-3 text-[13px] break-words text-muted-foreground">
      <b className="block text-sm font-medium text-foreground">{invoiceNo ? `Hoá đơn số ${invoiceNo}${issuedAt ? `, ngày ${formatDate(issuedAt)}` : ""}` : "Hoá đơn công ty"}</b>
      {companyName}, mã số thuế {taxCode}
      <br />
      {address}
      {(invoiceNo || !isCancelled) && <span className="block">{invoiceNo ? `Hoá đơn gửi tới ${email}` : `Cửa hàng xuất sau khi giao hàng và gửi tới ${email}`}</span>}
    </div>
  );
}

/** Bảng tính tiền của đơn đã đặt. Khoản nào bằng 0 thì bỏ. */
export function OrderMoney({ totals, className }: { totals: Totals; className?: string }) {
  const money: [string, number][] = [
    ["Tạm tính", totals.subtotal],
    ["Mã giảm giá", -totals.couponDiscount],
    ["Điểm tích luỹ", -totals.pointsDiscount],
    ["Phí giao hàng", totals.shippingFee],
    ["Giảm phí giao hàng", -totals.shippingDiscount],
  ];
  return (
    <dl className={cn("flex flex-col gap-2 tabular-nums", className)}>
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
  );
}
