"use client";

import { PAYMENT_LABELS } from "@/features/order/labels";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";

import { usePaymentShares } from "../hooks";
import type { Range } from "../period";
import { Panel } from "./panel";
import { ShareBar } from "./share-bar";

export function PaymentShares({ range, className }: { range: Range; className?: string }) {
  return (
    <Panel title="Cách khách trả tiền" action={<span className="text-[13px] text-muted-foreground">Tỷ lệ theo số đơn</span>} query={usePaymentShares(range)} isEmpty={(shares) => shares.length === 0} empty="Chưa có đơn nào giao xong trong khoảng này." className={className}>
      {(shares) => (
        <ul className="flex flex-col gap-4">
          {shares.map(({ method, orders, percent, amount }) => (
            <li key={method}>
              <div className="flex justify-between gap-3">
                <span>{PAYMENT_LABELS[method]}</span>
                <b className="font-medium">{formatPercent(percent)}</b>
              </div>
              <ShareBar percent={percent} />
              <p className="mt-1 text-[13px] text-muted-foreground">
                {formatNumber(orders)} đơn, {formatMoney(amount)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
