"use client";

import { cn } from "cn";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { AdminCategory, CategoryInput } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { categoryOptions } from "../category-options";
import { saveCategory, useAdminCategories, useDeleteCategory } from "../hooks";
import { CategorySpecsForm } from "./category-specs-form";

/** Cây bên trái, bấm vào một danh mục thì sửa ở bên phải. */
export function CategoryManager() {
  const { data: tree, error } = useAdminCategories();
  const canWrite = useCan("product.write");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  // Chọn theo mã rồi tìm lại trong cây, để lưu xong là thấy ngay dữ liệu mới
  const selected = tree && selectedId ? find(tree, selectedId) : undefined;

  if (error) return <FormError>{error.message}</FormError>;
  if (!tree) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
      <div className="rounded-lg bg-card p-2">
        <CategoryBranch categories={tree} selectedId={selectedId} onSelect={setSelectedId} />
        {canWrite && (
          <Button variant="link" className="mt-1 px-2.5" data-leave={selectedId === null ? undefined : true} onClick={() => setSelectedId(null)}>
            Thêm danh mục
          </Button>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <CategoryForm key={selected ? selected.id : `new-${tree.length}`} category={selected} tree={tree} canWrite={canWrite} onDeleted={() => setSelectedId(null)} />
        {selected && selected.children.length === 0 && <CategorySpecsForm key={`specs-${selected.id}`} categoryId={selected.id} canWrite={canWrite} />}
      </div>
    </div>
  );
}

const find = (tree: AdminCategory[], id: number): AdminCategory | undefined => tree.flatMap((c) => (c.id === id ? c : (find(c.children, id) ?? []))).at(0);

function CategoryBranch({ categories, selectedId, onSelect }: { categories: AdminCategory[]; selectedId: number | null; onSelect: (id: number) => void }) {
  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>
          <button
            type="button"
            data-leave={category.id === selectedId ? undefined : true}
            onClick={() => onSelect(category.id)}
            aria-current={category.id === selectedId ? "true" : undefined}
            className={cn("flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left hover:bg-muted", category.id === selectedId && "bg-primary-soft font-medium text-primary", !category.isActive && "text-muted-foreground")}
          >
            <span>
              {category.name}
              {!category.isActive && " (đang ẩn)"}
            </span>
            {category.productCount > 0 && <span className="text-[13px] text-muted-foreground tabular-nums">{formatNumber(category.productCount)}</span>}
          </button>
          {category.children.length > 0 && (
            <div className="ml-3 border-l pl-1.5">
              <CategoryBranch categories={category.children} selectedId={selectedId} onSelect={onSelect} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function CategoryForm({ category, tree, canWrite, onDeleted }: { category?: AdminCategory; tree: AdminCategory[]; canWrite: boolean; onDeleted: () => void }) {
  const refresh = useAfterSave(["admin", "categories"]);
  const remove = useDeleteCategory();
  const { register, handleSubmit, setError, control, reset, formState } = useForm<CategoryInput>({
    defaultValues: category
      ? {
          parentId: category.parentId ?? undefined,
          name: category.name,
          slug: category.slug,
          description: category.description ?? "",
          imageUrl: category.imageUrl ?? undefined,
          sortOrder: category.sortOrder,
          isActive: category.isActive,
        }
      : { name: "", slug: "", description: "", sortOrder: 0, isActive: true },
  });
  const { errors, isSubmitting, dirtyFields } = formState;
  // Không dùng `isDirty`: ô chọn và ô số chưa có giá trị mặc định đã bị tính là khác, form chưa đụng tới cũng thành "đã sửa"
  useLeaveWarning(Object.keys(dirtyFields).length > 0 && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const parentId = useWatch({ control, name: "parentId" });
  const parents = categoryOptions(tree).filter((c) => c.id !== category?.id);

  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      // Để trống là bỏ trường đó, backend tự sinh đường dẫn từ tên
      await saveCategory({ ...values, slug: values.slug || undefined }, category?.id);
      toast.success(category ? "Đã lưu danh mục" : `Đã thêm danh mục ${values.name}`);
      await refresh();
      // Thêm mới thì dọn form cho mục kế tiếp; sửa thì lấy bản vừa lưu làm mốc, để rời trang không bị hỏi "chưa lưu"
      reset(category ? values : undefined);
    }),
  );

  if (!category && !canWrite) return <Section title="Chọn một danh mục để xem" />;
  return (
    <Section title={category ? category.name : "Thêm danh mục"}>
      <form onSubmit={onSubmit} noValidate>
        <fieldset disabled={!canWrite} className="grid gap-4 sm:grid-cols-2">
          <FormError className="sm:col-span-2">{formError}</FormError>
          <TextField label="Tên" required error={errors.name?.message} {...register("name")} />
          <SelectField label="Nằm trong" required value={parentId ?? ""} error={errors.parentId?.message} {...register("parentId", { setValueAs: (v) => Number(v) || undefined })}>
            <option value="">Danh mục gốc</option>
            {parents.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </SelectField>
          <TextField label="Đường dẫn" hint="Để trống thì tự lấy từ tên. Đổi thì link cũ tự chuyển sang link mới." error={errors.slug?.message} {...register("slug")} />
          <TextField label="Thứ tự" type="number" min={0} required hint="Số nhỏ đứng trước" error={errors.sortOrder?.message} {...register("sortOrder", { setValueAs: (v) => Number(v) || 0 })} />
          <TextAreaField label="Giới thiệu" className="sm:col-span-2" hint="Hiện ở đầu trang danh mục và trên Google" error={errors.description?.message} {...register("description")} />
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
            Hiện ở cửa hàng
          </label>
          {canWrite && (
            <div className="flex gap-2 sm:col-span-2">
              <Button type="submit" disabled={isSubmitting}>
                {category ? "Lưu" : "Thêm danh mục"}
              </Button>
              {category && (
                <ConfirmButton
                  variant="plain"
                  title={`Xoá danh mục ${category.name}?`}
                  description="Chỉ xoá được danh mục không còn sản phẩm và không có danh mục con."
                  confirmLabel="Xoá"
                  onConfirm={() => remove.mutate(category.id, { onSuccess: onDeleted })}
                >
                  Xoá
                </ConfirmButton>
              )}
            </div>
          )}
        </fieldset>
      </form>
    </Section>
  );
}
