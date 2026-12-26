"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { formatDate, formatMoney } from "@/lib/format";

import { conditionText, discountText } from "../coupon-text";
import { usePublicCoupons } from "../hooks";

const SHOWN = 3;

/**
 * Mã đang mở cho mọi người, bấm là dùng. Không tải được thì thôi, khách vẫn tự gõ mã được.
 *
 * @param subtotal tiền hàng đang chọn, để nói còn thiếu bao nhiêu
 */
export function CouponSuggestions({ subtotal, onPick }: { subtotal: number; onPick: (code: string) => void }) {
  const { data: coupons = [] } = usePublicCoupons();
  const [isOpen, setOpen] = useState(false);
  if (coupons.length === 0) return null;
  return (
    <>
      <ul className="mt-3 divide-y border-y">
        {(isOpen ? coupons : coupons.slice(0, SHOWN)).map((coupon) => {
          const missing = coupon.minOrderAmount - subtotal;
          return (
            <li key={coupon.code} className="flex items-center justify-between gap-3 py-2">
              <div className="min-w-0 text-[13px]">
                <b>{coupon.code}</b>
                <span className="block">{discountText(coupon)}</span>
                <span className="block text-muted-foreground">{[conditionText(coupon), `Dùng tới ${formatDate(coupon.endsAt)}`].filter(Boolean).join(". ")}</span>
              </div>
              {missing > 0 ? (
                <span className="shrink-0 text-right text-[13px] whitespace-nowrap text-muted-foreground">
                  Mua thêm
                  <span className="block tabular-nums">{formatMoney(missing)}</span>
                </span>
              ) : (
                <Button variant="outline" size="sm" className="max-md:h-10 max-md:px-4" aria-label={`Dùng mã ${coupon.code}`} onClick={() => onPick(coupon.code)}>
                  Dùng
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      {!isOpen && coupons.length > SHOWN && (
        <Button variant="link" size="inline" className="mt-2 text-[13px]" onClick={() => setOpen(true)}>
          Xem thêm {coupons.length - SHOWN} mã
        </Button>
      )}
    </>
  );
}
