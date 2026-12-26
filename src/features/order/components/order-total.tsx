import { cn } from "cn";

import type { CartLine, Quote } from "@/lib/api-types";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

import { savedOnLines } from "../cart";

type Props = {
  lines: CartLine[];
  /** Tiền hàng theo giỏ, dùng khi chưa tính được phí giao. */
  subtotal: number;
  quote: Quote | null | undefined;
  isPickup: boolean;
  /** Tiền hàng đã qua ngưỡng miễn phí giao. Backend xét ngưỡng trước khi trừ mã giảm giá, nên biết chắc từ lúc chưa có địa chỉ. */
  isFreeShipping: boolean;
  /** Đang tính lại, số trên màn hình là số cũ. */
  isStale: boolean;
};

/** Bảng tính tiền. Mọi con số đều do backend tính, ở đây chỉ hiện. */
export function OrderTotal({ lines, subtotal, quote, isPickup, isFreeShipping, isStale }: Props) {
  const totals = quote?.totals;
  // Chưa chọn địa chỉ thì chưa biết phí giao. Gọi số này là "Tổng tiền" thì lát nữa tổng tự nhiên tăng lên
  const isMissingFee = !totals && !isPickup && !isFreeShipping;
  const saved = savedOnLines(lines) + (totals ? totals.couponDiscount + totals.shippingDiscount : 0);
  return (
    <div aria-live="polite" aria-busy={isStale} className={cn("transition-opacity", isStale && "opacity-50")}>
      <dl className="flex flex-col gap-3 tabular-nums">
        <Row label={`Tiền hàng (${lines.length} món)`}>{formatMoney(totals?.subtotal ?? subtotal)}</Row>
        {totals && totals.couponDiscount > 0 && (
          <Row label={`Mã ${quote?.coupon?.code}`} className="text-primary">
            −{formatMoney(totals.couponDiscount)}
          </Row>
        )}
        {totals && totals.pointsDiscount > 0 && (
          <Row label={`Dùng ${formatNumber(quote?.points?.used ?? 0)} điểm`} className="text-primary">
            −{formatMoney(totals.pointsDiscount)}
          </Row>
        )}
        {!isPickup && (
          <Row label="Phí giao hàng">{isMissingFee ? <span className="text-muted-foreground">Chọn địa chỉ để tính</span> : !totals || totals.shippingFee === 0 ? "Miễn phí" : formatMoney(totals.shippingFee)}</Row>
        )}
        {totals && totals.shippingDiscount > 0 && (
          <Row label="Giảm phí giao hàng" className="text-primary">
            −{formatMoney(totals.shippingDiscount)}
          </Row>
        )}
      </dl>
      <div className="mt-3 flex items-end justify-between gap-3 border-t pt-3">
        <span>
          <b className="block text-[15px]">{isMissingFee ? "Tạm tính" : "Tổng tiền"}</b>
          <span className="text-[13px] text-muted-foreground">{isMissingFee ? "Chưa gồm phí giao" : "Đã gồm VAT"}</span>
        </span>
        <span className="text-right">
          <b className="block text-[23px] leading-7 text-buy tabular-nums">{formatMoney(totals?.grandTotal ?? subtotal)}</b>
          {saved > 0 && <span className="text-[13px] text-primary">Rẻ hơn giá niêm yết {formatMoney(saved)}</span>}
        </span>
      </div>
      {quote?.points && quote.points.toEarn > 0 && <p className="mt-2 text-[13px] text-primary">Đơn hoàn thành thì bạn được cộng {formatNumber(quote.points.toEarn)} điểm</p>}
      {quote?.estimatedDeliveryFrom && quote.estimatedDeliveryTo && (
        <p className="mt-2 text-[13px] text-muted-foreground">
          Dự kiến {isPickup ? "có hàng" : "nhận hàng"} từ {formatDate(quote.estimatedDeliveryFrom)} tới {formatDate(quote.estimatedDeliveryTo)}
        </p>
      )}
    </div>
  );
}

const Row = ({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) => (
  <div className="flex justify-between gap-3">
    <dt>{label}</dt>
    <dd className={className}>{children}</dd>
  </div>
);
