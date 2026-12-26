"use client";

import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { CouponSuggestions } from "@/features/promotion/components/coupon-suggestions";
import type { CouponResult } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

type Props = { code: string; onChange: (code: string) => void; result: CouponResult | null | undefined; subtotal: number };

/** Mỗi đơn dùng một mã. Backend chỉ biết mã có dùng được không khi đã có nơi nhận, vì có mã giảm phí giao. */
export function CouponBox({ code, onChange, result, subtotal }: Props) {
  const [typed, setTyped] = useState("");
  const apply = (event: FormEvent) => {
    event.preventDefault();
    const next = typed.trim().toUpperCase();
    if (next) onChange(next);
    setTyped("");
  };
  return (
    <section className="rounded-lg bg-card p-4">
      <h2 className="mb-2 text-[15px] font-bold">Mã giảm giá</h2>
      <form onSubmit={apply} className="flex gap-1.5">
        <input
          aria-label="Mã giảm giá"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          maxLength={30}
          autoComplete="off"
          autoCapitalize="characters"
          placeholder="Nhập mã"
          className="h-10 min-w-0 flex-1 rounded-md border border-input px-3 text-base uppercase placeholder:normal-case md:text-sm"
        />
        <Button type="submit" disabled={!typed.trim()}>
          Áp dụng
        </Button>
      </form>
      {code && (
        <div className="mt-2 flex items-center justify-between gap-3 rounded-md border border-primary bg-primary-soft px-3 py-2">
          <div role="status" className="min-w-0 text-[13px]">
            <b>{code}</b>
            {!result ? (
              <span className="block text-muted-foreground">Chọn nơi nhận hàng để biết được giảm bao nhiêu</span>
            ) : result.applied ? (
              <span className="block text-primary">Đang dùng, bớt {formatMoney(result.discount)}</span>
            ) : (
              <span className="block text-buy">{result.reason ?? "Mã này không dùng được cho đơn này"}</span>
            )}
          </div>
          <Button variant="outline" size="sm" onClick={() => onChange("")}>
            Bỏ
          </Button>
        </div>
      )}
      {/* Đang dùng một mã rồi thì thôi gợi ý. Mã bị từ chối thì gợi ý lại để đổi */}
      {(!code || result?.applied === false) && <CouponSuggestions subtotal={subtotal} onPick={onChange} />}
    </section>
  );
}
