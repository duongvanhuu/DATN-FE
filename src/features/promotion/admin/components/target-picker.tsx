"use client";

import { X } from "lucide-react";
import { useDeferredValue, useState } from "react";

import { MIN_KEYWORD, SearchPicker } from "@/components/ui/search-picker";
import { SelectField } from "@/components/ui/text-field";
import { categoryOptions } from "@/features/catalog/admin/category-options";
import { useAdminCategories, useAdminProducts } from "@/features/catalog/admin/hooks";
import type { AdminProductRow } from "@/lib/api-types";

import { useProductNames } from "../hooks";

type Props = { categoryIds: number[]; productIds: number[]; onCategories: (ids: number[]) => void; onProducts: (ids: number[]) => void };

export function TargetPicker({ categoryIds, productIds, onCategories, onProducts }: Props) {
  const categories = categoryOptions(useAdminCategories().data ?? []);
  const names = useProductNames(productIds);
  const labelOf = (id: number) => categories.find((category) => category.id === id)?.label ?? `Danh mục số ${id}`;
  return (
    <div className="flex flex-col gap-4">
      {categoryIds.length + productIds.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {categoryIds.map((id) => (
            <Chip key={`c${id}`} label={labelOf(id)} onRemove={() => onCategories(categoryIds.filter((other) => other !== id))} />
          ))}
          {productIds.map((id) => (
            <Chip key={`p${id}`} label={names.get(id) ?? `Sản phẩm số ${id}`} onRemove={() => onProducts(productIds.filter((other) => other !== id))} />
          ))}
        </ul>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Thêm danh mục" value="" onChange={(event) => onCategories([...categoryIds, Number(event.target.value)])}>
          <option value="">Chọn danh mục</option>
          {categories
            .filter(({ id }) => !categoryIds.includes(id))
            .map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
        </SelectField>
        <ProductSearch onPick={({ id }) => !productIds.includes(id) && onProducts([...productIds, id])} />
      </div>
    </div>
  );
}

const Chip = ({ label, onRemove }: { label: string; onRemove: () => void }) => (
  <li className="flex max-w-full items-center gap-1 rounded-md bg-primary-soft py-1 pr-1 pl-2.5 text-[13px]">
    <span className="truncate">{label}</span>
    <button type="button" aria-label={`Bỏ ${label}`} onClick={onRemove} className="inline-flex size-7 shrink-0 items-center justify-center rounded-md hover:text-buy">
      <X size={14} />
    </button>
  </li>
);

function ProductSearch({ onPick }: { onPick: (product: AdminProductRow) => void }) {
  const [text, setText] = useState("");
  const keyword = useDeferredValue(text.trim());
  const { data, isFetching } = useAdminProducts({ q: keyword, size: 10 }, keyword.length >= MIN_KEYWORD);
  return (
    <SearchPicker label="Thêm sản phẩm" placeholder="Gõ tên hoặc mã sản phẩm" text={text} onText={setText} items={data?.data ?? []} isFetching={isFetching} nameOf={({ name }) => name} onPick={onPick}>
      {({ name, code }) => (
        <>
          {name}
          <span className="block text-[13px] text-muted-foreground">{code}</span>
        </>
      )}
    </SearchPicker>
  );
}
