"use client";

import { NumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";

import { type QuantityRule, toValidQuantity } from "@/lib/quantity";

type Props = {
  value: number;
  onChange: (quantity: number) => void;
  rule: QuantityRule;
  label: string;
  max?: number;
  /**
   * Báo số mới ngay từng lần gõ, không đợi rời ô. Chỉ dùng khi số không cần làm tròn (tối thiểu 0, bội số 1).
   * Đợi rời ô thì bấm thẳng vào nút gửi mới chốt số, phần tính theo số đó hiện ra đẩy nút đi và lần bấm bị trượt.
   */
  live?: boolean;
};

/** Ô số lượng theo quy định bán của từng loại: tối thiểu bao nhiêu, mỗi lần tăng bao nhiêu. Gõ số lẻ thì tự làm tròn lên. */
export function QuantityField({ value, onChange, rule, label, max, live = false }: Props) {
  const button = "inline-flex w-10 items-center justify-center hover:bg-primary-soft disabled:opacity-40";
  return (
    <NumberField.Root
      value={value}
      min={rule.minOrderQty}
      max={max}
      step={rule.orderMultiple}
      locale="vi-VN"
      // Chờ khách gõ xong mới làm tròn, không thì đang gõ "25" đã bị đổi thành "10"
      onValueCommitted={(typed) => onChange(toValidQuantity(typed ?? 0, rule))}
      onValueChange={(typed, { reason }) => {
        if (live) onChange(Math.min(toValidQuantity(typed ?? 0, rule), max ?? Infinity));
        else if (reason === "increment-press" || reason === "decrement-press") onChange(toValidQuantity(typed ?? 0, rule));
      }}
    >
      <NumberField.Group className="flex h-[42px] w-fit overflow-hidden rounded-md border border-input bg-card">
        <NumberField.Decrement aria-label="Bớt" className={button}>
          <Minus size={16} />
        </NumberField.Decrement>
        <NumberField.Input
          aria-label={label}
          onKeyDown={(event) => {
            // Enter cũng là gõ xong: rời ô để chạy onValueCommitted
            if (event.key === "Enter") event.currentTarget.blur();
          }}
          className="w-[68px] border-x border-line text-center text-[15px] tabular-nums outline-offset-[-2px]"
        />
        <NumberField.Increment aria-label="Thêm" className={button}>
          <Plus size={16} />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
