"use client";

import { cn } from "cn";
import { type FormEvent, useState } from "react";

import { SectionHead } from "@/components/section-head";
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
      <SectionHead title="Mã giảm giá" className="mb-3" />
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
        // Chỉ viền xanh khi backend đã nhận mã. Chưa có nơi nhận thì chưa ai kiểm tra, không được trông như đã dùng được
        <div
          className={cn(
            "mt-2 flex items-center justify-between gap-3 rounded-md border px-3 py-2",
            !result ? "border-dashed border-input bg-muted" : result.applied ? "border-primary bg-primary-soft" : "border-buy bg-buy-soft",
          )}
        >
          <div role="status" className="min-w-0 text-[13px]">
            <b>{code}</b>
            {!result ? (
              <span className="block text-muted-foreground">Chưa kiểm tra mã. Chọn nơi nhận hàng để biết mã có dùng được không.</span>
            ) : result.applied ? (
              <span className="block text-primary">Đang dùng, bớt {formatMoney(result.discount)}</span>
            ) : (
              <span className="block text-buy">{result.reason ?? "Mã này không dùng được cho đơn này"}</span>
            )}
          </div>
          <Button variant="outline" size="sm" className="max-md:h-10 max-md:px-4" onClick={() => onChange("")}>
            Bỏ
          </Button>
        </div>
      )}
      {/* Đang dùng một mã rồi thì thôi gợi ý. Mã bị từ chối thì gợi ý các mã khác để đổi */}
      {(!code || result?.applied === false) && <CouponSuggestions subtotal={subtotal} rejected={code || undefined} onPick={onChange} />}
    </section>
  );
}
