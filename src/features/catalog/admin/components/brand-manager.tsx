"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { AdminBrand, BrandInput } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveBrand, useAdminBrands, useDeleteBrand } from "../hooks";

export function BrandManager() {
  const { data: brands, error } = useAdminBrands();
  const remove = useDeleteBrand();
  const canWrite = useCan("product.write");
  const [editing, setEditing] = useState<AdminBrand | null>(null);
  if (error) return <FormError>{error.message}</FormError>;
  if (!brands) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <Table>
        <thead>
          <tr>
            <th scope="col">Tên</th>
            <th scope="col">Đường dẫn</th>
            <th scope="col" className="text-right!">Sản phẩm</th>
            <th scope="col">Cửa hàng</th>
            {canWrite && <th scope="col" />}
          </tr>
        </thead>
        <tbody>
          {brands.map((brand) => (
            <tr key={brand.id}>
              <td className="font-medium">{brand.name}</td>
              <td className="text-muted-foreground">{brand.slug}</td>
              <td className="text-right tabular-nums">{formatNumber(brand.productCount)}</td>
              <td>{brand.isActive ? "Đang hiện" : "Đang ẩn"}</td>
              {canWrite && (
                <td className="whitespace-nowrap">
                  <span className="flex justify-end gap-2">
                    <Button variant="plain" size="sm" aria-label={`Sửa ${brand.name}`} data-leave={editing?.id === brand.id ? undefined : true} onClick={() => setEditing(brand)}>
                      Sửa
                    </Button>
                    <ConfirmButton
                      variant="plain"
                      size="sm"
                      title={`Xoá thương hiệu ${brand.name}?`}
                      description="Chỉ xoá được khi không còn sản phẩm nào."
                      confirmLabel="Xoá"
                      onConfirm={() => remove.mutate(brand.id, { onSuccess: () => setEditing(null) })}
                    >
                      Xoá
                    </ConfirmButton>
                  </span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      {canWrite && <BrandForm key={editing?.id ?? "new"} brand={editing} onDone={() => setEditing(null)} />}
    </div>
  );
}

function BrandForm({ brand, onDone }: { brand: AdminBrand | null; onDone: () => void }) {
  const refresh = useAfterSave(["admin", "brands"]);
  const { register, handleSubmit, setError, reset, formState } = useForm<BrandInput>({
    defaultValues: brand ? { name: brand.name, slug: brand.slug, logoUrl: brand.logoUrl ?? undefined, isActive: brand.isActive } : { name: "", slug: "", isActive: true },
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await saveBrand({ ...values, slug: values.slug || undefined }, brand?.id);
      toast.success("Đã lưu thương hiệu");
      await refresh();
      reset();
      onDone();
    }),
  );
  return (
    <Section title={brand ? `Sửa ${brand.name}` : "Thêm thương hiệu"}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Tên" required error={errors.name?.message} {...register("name")} />
        <TextField label="Đường dẫn" hint="Để trống thì tự lấy từ tên" error={errors.slug?.message} {...register("slug")} />
        <label className="flex items-center gap-2">
          <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
          Hiện ở cửa hàng
        </label>
        <div className="flex gap-2">
          <Button type="submit" disabled={isSubmitting}>
            {brand ? "Lưu" : "Thêm thương hiệu"}
          </Button>
          {brand && (
            <Button variant="plain" onClick={onDone}>
              Thôi
            </Button>
          )}
        </div>
      </form>
    </Section>
  );
}
