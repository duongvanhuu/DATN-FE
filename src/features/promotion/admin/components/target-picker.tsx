"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { X } from "lucide-react";
import { useDeferredValue, useState } from "react";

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
  const [open, setOpen] = useState(false);
  const keyword = useDeferredValue(text.trim());
  const isLongEnough = keyword.length >= 2;
  const { data, isFetching } = useAdminProducts({ q: keyword, size: 10 }, isLongEnough);
  const products = isLongEnough ? (data?.data ?? []) : [];
  return (
    <Autocomplete.Root
      items={products}
      value={text}
      onValueChange={(value, { reason }) => reason !== "item-press" && setText(value)}
      open={open && isLongEnough}
      onOpenChange={setOpen}
      itemToStringValue={(product: AdminProductRow) => product.name}
      filter={null}
    >
      <label>
        <span className="mb-1 block font-medium">
          Thêm sản phẩm <span className="font-normal text-muted-foreground">(không bắt buộc)</span>
        </span>
        <Autocomplete.Input
          placeholder="Gõ tên hoặc mã sản phẩm"
          // Enter ở ô này là chọn sản phẩm, không phải gửi cả form
          onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
          className="h-11 w-full rounded-md border border-input bg-card px-3 text-base md:text-sm"
        />
      </label>
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4} align="start" className="z-50 outline-none">
          <Autocomplete.Popup aria-busy={isFetching || undefined} className="max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] overflow-y-auto rounded-lg bg-card py-1 shadow-pop">
            <Autocomplete.Empty>
              <p className="px-3 py-3 text-muted-foreground empty:hidden">{!isFetching && `Không có sản phẩm nào khớp “${keyword}”`}</p>
            </Autocomplete.Empty>
            <Autocomplete.List>
              {(product: AdminProductRow) => (
                <Autocomplete.Item
                  key={product.id}
                  value={product}
                  onClick={() => {
                    setText("");
                    setOpen(false);
                    onPick(product);
                  }}
                  className="cursor-pointer px-3 py-2 leading-snug outline-none data-highlighted:bg-primary-soft"
                >
                  {product.name}
                  <span className="block text-[13px] text-muted-foreground">{product.code}</span>
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
