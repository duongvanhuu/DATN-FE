"use client";

import { Button } from "@/components/ui/button";
import type { Facet } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

/** Lọc theo khoảng số, ví dụ điện áp cấp. Hàng khớp khi khoảng của nó chạm khoảng khách nhập. */
export function RangeFilter({ facet, value, onChange }: { facet: Facet; value?: string; onChange: (value: string | null) => void }) {
  const [from = "", to = ""] = value?.slice(facet.code.length + 1).split("..") ?? [];

  function submit(data: FormData) {
    const [min, max] = [data.get("min"), data.get("max")].map((x) => String(x).trim().replace(",", "."));
    onChange(min || max ? `${facet.code}:${min}..${max}` : null);
  }

  return (
    <form action={submit}>
      <div className="flex items-center gap-1.5">
        {(["min", "max"] as const).map((name) => (
          <label key={name} className="flex min-w-0 flex-1 items-center rounded-md border border-input px-2 focus-within:outline-2 focus-within:outline-ring">
            <span className="sr-only">{`${facet.name} ${name === "min" ? "từ" : "đến"}`}</span>
            <input
              name={name}
              inputMode="decimal"
              pattern="[0-9]*[.,]?[0-9]*"
              defaultValue={name === "min" ? from : to}
              placeholder={name === "min" ? "Từ" : "Đến"}
              className="h-8 w-full min-w-0 outline-none"
            />
            <span className="text-muted-foreground">{facet.unit}</span>
          </label>
        ))}
        <Button type="submit" variant="outline" size="sm" className="px-2">
          Lọc
        </Button>
      </div>
      {facet.min !== null && facet.max !== null && (
        <p className="mt-1.5 text-xs text-muted-foreground">
          Có hàng từ {formatNumber(facet.min)} đến {formatNumber(facet.max)} {facet.unit}
        </p>
      )}
    </form>
  );
}
