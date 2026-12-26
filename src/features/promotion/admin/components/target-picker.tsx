"use client";

import { RemovableChip } from "@/components/ui/removable-chip";
import { SelectField } from "@/components/ui/text-field";
import { categoryOptions } from "@/features/catalog/admin/category-options";
import { ProductSearch } from "@/features/catalog/admin/components/product-search";
import { useAdminCategories } from "@/features/catalog/admin/hooks";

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
            <RemovableChip key={`c${id}`} label={labelOf(id)} onRemove={() => onCategories(categoryIds.filter((other) => other !== id))} />
          ))}
          {productIds.map((id) => (
            <RemovableChip key={`p${id}`} label={names.get(id) ?? `Sản phẩm số ${id}`} onRemove={() => onProducts(productIds.filter((other) => other !== id))} />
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
        <ProductSearch exclude={productIds} onPick={({ id }) => onProducts([...productIds, id])} />
      </div>
    </div>
  );
}
