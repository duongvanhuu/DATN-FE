"use client";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { type ReactNode, useState } from "react";

import { SectionHead } from "@/components/section-head";
import type { Facet } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { NO_FILTER, PRICE_RANGES } from "../filter-params";
import type { FilterCounts } from "../server";
import { toggle, useFilter } from "../use-filter";
import { PriceFilter, RangeFilter } from "./range-filter";

/** Hàng nhiều loại thì có tới 16 nhóm thông số. Mở sẵn hai nhóm đầu, cùng với Giá là đủ một màn hình. */
const OPEN_FACETS = 2;

/** Dùng chung cho cột trái ở máy tính và bảng trượt ở điện thoại. */
export function FilterPanel({ facets, counts }: { facets: Facet[]; counts: FilterCounts }) {
  const { filter, update, isPending } = useFilter();
  const { minPrice, maxPrice } = filter;
  const isUsed = ({ code }: Facet) =>
    code === "category" ? filter.category !== null : code === "brand" ? filter.brand.length > 0 : filter.spec.some((s) => s.startsWith(`${code}:`));
  /** Nhóm hàng chỉ chọn được một, bấm nhóm khác là đổi. Thương hiệu và thông số chọn được nhiều. */
  const choice = (code: string, value: string): { checked: boolean; patch: Parameters<typeof update>[0] } => {
    if (code === "category") return { checked: filter.category === value, patch: { category: filter.category === value ? null : value } };
    if (code === "brand") return { checked: filter.brand.includes(value), patch: { brand: toggle(filter.brand, value) } };
    const spec = `${code}:${value}`;
    return { checked: filter.spec.includes(spec), patch: { spec: toggle(filter.spec, spec) } };
  };
  return (
    <div data-pending={isPending} className="text-[13px]">
      <SectionHead
        title="Lọc sản phẩm"
        className="mx-3 flex-nowrap items-center py-3 max-lg:hidden"
        action={
          <button type="button" onClick={() => update(NO_FILTER)} className="shrink-0 text-xs whitespace-nowrap text-link hover:underline">
            Bỏ hết
          </button>
        }
      />
      <div className="px-3 pb-2 max-lg:pt-2">
        <Option checked={filter.inStock} onChange={() => update({ inStock: filter.inStock ? null : true })}>
          Chỉ hiện hàng còn trong kho
        </Option>
        <Option checked={filter.discounted} count={counts.discounted} onChange={() => update({ discounted: filter.discounted ? null : true })}>
          Đang giảm giá
        </Option>
      </div>
      <Section title="Giá" isOpen>
        {PRICE_RANGES.map(({ label, ...range }, i) => {
          const checked = minPrice === range.minPrice && maxPrice === range.maxPrice;
          return (
            <Option key={label} checked={checked} count={counts.prices[i]} onChange={() => update(checked ? { minPrice: null, maxPrice: null } : range)}>
              {label}
            </Option>
          );
        })}
        <div className="pt-1.5">
          <PriceFilter key={`${minPrice}-${maxPrice}`} minPrice={minPrice} maxPrice={maxPrice} onChange={update} />
        </div>
      </Section>
      {facets.map((facet, i) =>
        facet.type === "RANGE" ? (
          <Section key={facet.code} title={facet.name} isOpen={i < OPEN_FACETS || isUsed(facet)}>
            <RangeFilter
              // Đổi khoá để ô nhập lấy lại giá trị trên URL khi khách bấm "Bỏ hết" hoặc quay lại
              key={filter.spec.find((s) => s.startsWith(`${facet.code}:`)) ?? ""}
              facet={facet}
              value={filter.spec.find((s) => s.startsWith(`${facet.code}:`))}
              onChange={(value) => update({ spec: [...filter.spec.filter((s) => !s.startsWith(`${facet.code}:`)), ...(value ? [value] : [])] })}
            />
          </Section>
        ) : (
          <Section key={facet.code} title={facet.name} isOpen={i < OPEN_FACETS || isUsed(facet)}>
            {facet.options.map((option) => {
              const { checked, patch } = choice(facet.code, option.value);
              return (
                <Option key={option.value} checked={checked} onChange={() => update(patch)} count={option.count}>
                  {option.label}
                </Option>
              );
            })}
          </Section>
        ),
      )}
    </div>
  );
}

/** Chỉ xét `isOpen` lúc đầu, sau đó khách tự mở, tự gập. Bỏ tích mục cuối cùng mà nhóm gập lại ngay thì khó chịu. */
function Section({ title, isOpen, children }: { title: string; isOpen: boolean; children: ReactNode }) {
  const [initial] = useState(isOpen);
  return (
    <details open={initial} className="group/section border-t">
      <summary className="flex min-h-9 list-none items-center justify-between px-3 font-bold hover:text-primary max-lg:min-h-11 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown size={16} className="text-muted-foreground transition-transform group-open/section:rotate-180" aria-hidden="true" />
      </summary>
      <div role="group" aria-label={title} className="px-3 pb-3">
        {children}
      </div>
    </details>
  );
}

function Option({ checked, onChange, count, children }: { checked: boolean; onChange: () => void; count?: number; children: ReactNode }) {
  const isEmpty = count === 0 && !checked;
  return (
    <label className={cn("flex min-h-7 items-center gap-2 max-lg:min-h-10 has-checked:font-medium has-checked:text-primary-dark", isEmpty ? "cursor-not-allowed text-muted-foreground" : "cursor-pointer")}>
      <input type="checkbox" checked={checked} disabled={isEmpty} onChange={onChange} className="size-4 shrink-0 accent-primary" />
      <span className="flex-1">{children}</span>
      {count !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{formatNumber(count)}</span>}
    </label>
  );
}
