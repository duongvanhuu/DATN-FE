"use client";

import { Button } from "@/components/ui/button";
import type { Facet } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { type PriceRange, toPriceRange } from "../filter-params";

/** Lọc theo khoảng số, ví dụ điện áp cấp. Hàng khớp khi khoảng của nó chạm khoảng khách nhập. */
export function RangeFilter({ facet, value, onChange }: { facet: Facet; value?: string; onChange: (value: string | null) => void }) {
  const [from = "", to = ""] = value?.slice(facet.code.length + 1).split("..") ?? [];
  return (
    <>
      <RangeForm
        name={facet.name}
        unit={facet.unit}
        from={from}
        to={to}
        inputMode="decimal"
        pattern="[0-9]*[.,]?[0-9]*"
        onSubmit={(...ends) => {
          const [min, max] = ends.map((x) => x.replace(",", "."));
          onChange(min || max ? `${facet.code}:${min}..${max}` : null);
        }}
      />
      {facet.min !== null && facet.max !== null && (
        <p className="mt-1.5 text-xs text-muted-foreground">
          Có hàng từ {formatNumber(facet.min)} đến {formatNumber(facet.max)} {facet.unit}
        </p>
      )}
    </>
  );
}

export function PriceFilter({ minPrice, maxPrice, onChange }: PriceRange & { onChange: (range: PriceRange) => void }) {
  const text = (amount: number | null) => (amount === null ? "" : formatNumber(amount));
  return (
    <RangeForm
      name="Giá"
      unit="đ"
      from={text(minPrice)}
      to={text(maxPrice)}
      inputMode="numeric"
      pattern="[0-9., ]*[kKđ]?"
      onSubmit={(from, to) => onChange(toPriceRange(from, to))}
    />
  );
}

type RangeFormProps = { name: string; unit: string | null; from: string; to: string; inputMode: "decimal" | "numeric"; pattern: string; onSubmit: (from: string, to: string) => void };

function RangeForm({ name, unit, from, to, inputMode, pattern, onSubmit }: RangeFormProps) {
  const submit = (data: FormData) => onSubmit(String(data.get("from")).trim(), String(data.get("to")).trim());
  const input = (field: "from" | "to", label: string, value: string) => (
    <label className="flex min-w-0 flex-1 items-center rounded-md border border-input px-2 focus-within:outline-2 focus-within:outline-ring">
      <span className="sr-only">{`${name} ${label.toLowerCase()}`}</span>
      <input name={field} inputMode={inputMode} pattern={pattern} defaultValue={value} placeholder={label} className="h-8 w-full min-w-0 outline-none max-lg:h-10 max-lg:text-base" />
      <span className="text-muted-foreground">{unit}</span>
    </label>
  );
  return (
    <form action={submit} className="flex items-center gap-1.5">
      {input("from", "Từ", from)}
      {input("to", "Đến", to)}
      <Button type="submit" variant="outline" size="sm" className="px-2 max-lg:h-10 max-lg:px-3">
        Lọc
      </Button>
    </form>
  );
}
