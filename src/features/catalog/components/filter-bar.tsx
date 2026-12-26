"use client";

import { cn } from "cn";
import { SlidersHorizontal, X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import type { Facet } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

import { type Filter, NO_FILTER } from "../filter-params";
import type { FilterCounts } from "../server";
import { toggle, useFilter } from "../use-filter";
import { FilterPanel } from "./filter-panel";

const SORT_LABELS = [
  { value: "bestselling", label: "Bán chạy" },
  { value: "newest", label: "Mới về" },
  { value: "price", label: "Giá thấp đến cao" },
  { value: "-price", label: "Giá cao đến thấp" },
] as const;

/** Thanh sắp xếp, nút mở bộ lọc ở điện thoại, và các mục đang lọc. */
export function FilterBar({ facets, counts, total, searching = false }: { facets: Facet[]; counts: FilterCounts; total: number; searching?: boolean }) {
  const { filter, update, isPending } = useFilter();
  const chips = activeChips(filter, facets);
  const sort = filter.sort ?? (searching ? "relevance" : "bestselling");
  const sorts = searching ? [{ value: "relevance", label: "Khớp nhất" } as const, ...SORT_LABELS] : SORT_LABELS;

  return (
    <div data-pending={isPending} className="flex flex-col gap-2 text-[13px]">
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-lg bg-card px-3 py-2">
        <Drawer>
          <DrawerTrigger className={buttonVariants({ variant: "outline", className: "px-3 text-[13px] lg:hidden" })}>
            <SlidersHorizontal size={16} />
            Lọc{chips.length > 0 && ` (${chips.length})`}
          </DrawerTrigger>
          <DrawerContent
            title="Bộ lọc"
            footer={
              <>
                <Button variant="plain" className="h-11 w-24" onClick={() => update(NO_FILTER)}>
                  Bỏ hết
                </Button>
                <DrawerClose className={buttonVariants({ className: "h-11 flex-1" })}>Xem {formatNumber(total)} sản phẩm</DrawerClose>
              </>
            }
          >
            <FilterPanel facets={facets} counts={counts} />
          </DrawerContent>
        </Drawer>
        <span className="mr-1 shrink-0 text-muted-foreground max-lg:hidden">Sắp xếp</span>
        {sorts.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={sort === value}
            onClick={() => update({ sort: value })}
            className={cn(
              "h-[34px] shrink-0 rounded-md max-lg:h-10 border border-[#c9d1cd] px-4 whitespace-nowrap hover:border-primary",
              sort === value && "border-primary bg-primary text-white",
            )}
          >
            {label}
          </button>
        ))}
        {/* Trình đọc màn hình nghe ở dòng số món trong ProductListing, chỗ đó báo lại mỗi khi đổi bộ lọc */}
        <span aria-hidden="true" className="ml-auto shrink-0 pl-3 text-muted-foreground tabular-nums max-lg:hidden">
          {formatNumber(total)} sản phẩm
        </span>
      </div>
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground">Đang lọc theo</span>
          {chips.map(({ id, label, without }) => (
            <button
              key={id}
              type="button"
              onClick={() => update(without)}
              aria-label={`Bỏ lọc ${label}`}
              className="inline-flex min-h-[30px] items-center gap-1.5 max-lg:min-h-10 rounded-md border border-primary bg-primary-soft pr-2 pl-3 text-primary-dark"
            >
              {label}
              <X size={13} strokeWidth={2.4} />
            </button>
          ))}
          <button type="button" onClick={() => update(NO_FILTER)} className="min-h-[30px] px-1 text-link hover:underline max-lg:min-h-10 max-lg:px-2">
            Bỏ hết
          </button>
        </div>
      )}
    </div>
  );
}

/** Mỗi mục đang lọc là một nút, `without` là bộ lọc sau khi bỏ mục đó. */
type Chip = { id: string; label: string; without: Partial<Filter> };

function activeChips(filter: Filter, facets: Facet[]): Chip[] {
  const chips: Chip[] = [];
  if (filter.inStock) chips.push({ id: "inStock", label: "Còn hàng", without: { inStock: false } });
  if (filter.discounted) chips.push({ id: "discounted", label: "Đang giảm giá", without: { discounted: false } });
  // Trang danh mục không có nhóm lọc này, ?category= gõ tay vào thì không có tác dụng nên cũng không hiện
  const groups = facets.find((f) => f.code === "category")?.options;
  if (filter.category && groups) {
    chips.push({ id: "category", label: groups.find((o) => o.value === filter.category)?.label ?? filter.category, without: { category: null } });
  }
  for (const slug of filter.brand) {
    const brand = facets.find((f) => f.code === "brand")?.options.find((o) => o.value === slug);
    chips.push({ id: slug, label: brand?.label ?? slug, without: { brand: toggle(filter.brand, slug) } });
  }
  for (const spec of filter.spec) {
    const colon = spec.indexOf(":");
    const [code, value] = [spec.slice(0, colon), spec.slice(colon + 1)];
    const facet = facets.find((f) => f.code === code);
    const label = value.includes("..") ? `${facet?.name ?? code} ${rangeLabel(value)} ${facet?.unit ?? ""}`.trim() : value;
    chips.push({ id: spec, label, without: { spec: toggle(filter.spec, spec) } });
  }
  const { minPrice, maxPrice } = filter;
  if (minPrice !== null || maxPrice !== null) {
    const label =
      minPrice === null ? `Dưới ${formatMoney(maxPrice!)}` : maxPrice === null ? `Trên ${formatMoney(minPrice)}` : `${formatMoney(minPrice)} - ${formatMoney(maxPrice)}`;
    chips.push({ id: "price", label, without: { minPrice: null, maxPrice: null } });
  }
  return chips;
}

/** "3..5" → "3 đến 5", "3.." → "từ 3", "..5" → "đến 5" */
function rangeLabel(range: string) {
  const [min, max] = range.split("..");
  return min && max ? `${min} đến ${max}` : min ? `từ ${min}` : `đến ${max}`;
}
