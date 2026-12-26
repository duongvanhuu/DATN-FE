"use client";

import { SectionHead } from "@/components/section-head";
import { QuantityField } from "@/components/ui/quantity-field";
import type { LoyaltyRules, QuotePoints } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

import { spendText } from "../point-rules";

const ONE_BY_ONE = { minOrderQty: 1, orderMultiple: 1 };

type Props = {
  points: QuotePoints;
  /** Số khách muốn dùng, 0 là không dùng. Lớn hơn mức cho phép thì backend tự giảm xuống. */
  wanted: number;
  /** Tiền giảm nhờ điểm, do backend tính */
  discount: number;
  rules: LoyaltyRules;
  onChange: (points: number) => void;
};

/** Dùng điểm cho đơn đang đặt. Tích vào là dùng hết mức cho phép, sau đó bớt được. */
export function PointBox({ points: { balance, usable }, wanted, discount, rules, onChange }: Props) {
  if (balance === 0 || rules.maxPercent === 0) return null;
  // Lấy theo ý khách chứ không theo câu trả lời của backend, để bấm là thấy đổi ngay
  const used = Math.min(wanted, usable);
  // Gửi cả số dư thay vì mức cho phép hiện tại: khách mua thêm thì mức đó tăng, số dùng tăng theo
  const spendAll = () => onChange(balance);
  return (
    <section className="rounded-lg bg-card p-4">
      <SectionHead title="Điểm tích luỹ" className="mb-3" />
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={used > 0} disabled={usable === 0} onChange={(event) => (event.target.checked ? spendAll() : onChange(0))} className="mt-0.5 size-[18px] accent-primary" />
        <span>
          Dùng điểm, bạn đang có {formatNumber(balance)}
          <span className="block text-[13px] text-muted-foreground">{usable === 0 ? "Đơn này chưa đủ lớn để dùng điểm." : spendText(rules)}</span>
        </span>
      </label>
      {used > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-7">
          <QuantityField value={used} max={usable} rule={ONE_BY_ONE} label="Số điểm muốn dùng" onChange={(next) => (next >= usable ? spendAll() : onChange(next))} />
          {discount > 0 && <span className="text-primary tabular-nums">Giảm {formatMoney(discount)}</span>}
        </div>
      )}
    </section>
  );
}
