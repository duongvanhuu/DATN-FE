"use client";

import type { ReactNode } from "react";

import type { Facet } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { NO_FILTER } from "../filter-params";
import { toggle, useFilter } from "../use-filter";
import { RangeFilter } from "./range-filter";

const PRICES: { label: string; min: number | null; max: number | null }[] = [
  { label: "Dưới 20.000đ", min: null, max: 20_000 },
  { label: "20.000 - 80.000đ", min: 20_000, max: 80_000 },
  { label: "80.000 - 200.000đ", min: 80_000, max: 200_000 },
  { label: "Trên 200.000đ", min: 200_000, max: null },
];

/** Dùng chung cho cột trái ở máy tính và bảng trượt ở điện thoại. */
export function FilterPanel({ facets }: { facets: Facet[] }) {
  const { filter, update, isPending } = useFilter();
  return (
    <div data-pending={isPending} className="text-[13px]">
      <div className="flex items-center justify-between px-3 py-2.5 max-lg:hidden">
        <h2 className="text-sm font-bold">Lọc sản phẩm</h2>
        <button type="button" onClick={() => update(NO_FILTER)} className="text-xs text-link hover:underline">
          Bỏ hết
        </button>
      </div>
      <div className="px-3 pb-2 max-lg:pt-2">
        <Option checked={filter.inStock} onChange={() => update({ inStock: filter.inStock ? null : true })}>
          Chỉ hiện hàng còn trong kho
        </Option>
      </div>
      {facets.map((facet) =>
        facet.type === "RANGE" ? (
          <Section key={facet.code} title={facet.name}>
            <RangeFilter
              // Đổi khoá để ô nhập lấy lại giá trị trên URL khi khách bấm "Bỏ hết" hoặc quay lại
              key={filter.spec.find((s) => s.startsWith(`${facet.code}:`)) ?? ""}
              facet={facet}
              value={filter.spec.find((s) => s.startsWith(`${facet.code}:`))}
              onChange={(value) => update({ spec: [...filter.spec.filter((s) => !s.startsWith(`${facet.code}:`)), ...(value ? [value] : [])] })}
            />
          </Section>
        ) : (
          <Section key={facet.code} title={facet.name}>
            {facet.options.map((option) => {
              const isBrand = facet.code === "brand";
              const value = isBrand ? option.value : `${facet.code}:${option.value}`;
              return (
                <Option
                  key={option.value}
                  checked={(isBrand ? filter.brand : filter.spec).includes(value)}
                  onChange={() => update(isBrand ? { brand: toggle(filter.brand, value) } : { spec: toggle(filter.spec, value) })}
                  count={option.count}
                >
                  {option.label}
                </Option>
              );
            })}
          </Section>
        ),
      )}
      <Section title="Giá">
        {PRICES.map(({ label, min, max }) => {
          const checked = filter.minPrice === min && filter.maxPrice === max;
          return (
            <Option key={label} checked={checked} onChange={() => update(checked ? { minPrice: null, maxPrice: null } : { minPrice: min, maxPrice: max })}>
              {label}
            </Option>
          );
        })}
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t px-3 py-2.5">
      <legend className="float-left mb-1 w-full font-bold">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Option({ checked, onChange, count, children }: { checked: boolean; onChange: () => void; count?: number; children: ReactNode }) {
  return (
    <label className="flex min-h-7 cursor-pointer items-center gap-2 max-lg:min-h-10 has-checked:font-medium has-checked:text-primary-dark">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 shrink-0 accent-primary" />
      <span className="flex-1">{children}</span>
      {count !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{formatNumber(count)}</span>}
    </label>
  );
}
