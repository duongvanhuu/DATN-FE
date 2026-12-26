"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { Supplier } from "@/lib/api-types";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveSupplier, useSuppliers } from "../hooks";

export function SupplierManager() {
  const { data: suppliers, error } = useSuppliers();
  const canWrite = useCan("inventory.write");
  const [editing, setEditing] = useState<Supplier | null>(null);
  if (error) return <FormError>{error.message}</FormError>;
  if (!suppliers) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      {suppliers.length === 0 ? (
        <Notice heading="h2" title="Chưa có nhà cung cấp nào">
          Phiếu nhập hàng bắt buộc có nhà cung cấp.
        </Notice>
      ) : (
        <Table>
          <thead>
            <tr>
              <th scope="col">Mã</th>
              <th scope="col">Tên</th>
              <th scope="col">Liên hệ</th>
              <th scope="col">Mã số thuế</th>
              <th scope="col">Trạng thái</th>
              {canWrite && <th scope="col" />}
            </tr>
          </thead>
          <tbody>
            {suppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td className="font-medium whitespace-nowrap">{supplier.code}</td>
                <td>
                  {supplier.name}
                  {supplier.address && <span className="block text-[13px] text-muted-foreground">{supplier.address}</span>}
                </td>
                <td>
                  {supplier.phone}
                  {supplier.email && <span className="block text-[13px] text-muted-foreground">{supplier.email}</span>}
                </td>
                <td className="tabular-nums">{supplier.taxCode}</td>
                <td className="whitespace-nowrap">{supplier.isActive ? "Đang dùng" : "Đã tắt"}</td>
                {canWrite && (
                  <td className="text-right">
                    <Button variant="plain" size="sm" aria-label={`Sửa ${supplier.name}`} data-leave={editing?.id === supplier.id ? undefined : true} onClick={() => setEditing(supplier)}>
                      Sửa
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {canWrite && <SupplierForm key={editing?.id ?? "new"} supplier={editing} onDone={() => setEditing(null)} />}
    </div>
  );
}

type Values = { code: string; name: string; phone: string; email: string; address: string; taxCode: string; isActive: boolean };

function SupplierForm({ supplier, onDone }: { supplier: Supplier | null; onDone: () => void }) {
  const refresh = useAfterSave(["admin", "suppliers"]);
  const { register, handleSubmit, setError, reset, formState } = useForm<Values>({
    defaultValues: {
      code: supplier?.code ?? "",
      name: supplier?.name ?? "",
      phone: supplier?.phone ?? "",
      email: supplier?.email ?? "",
      address: supplier?.address ?? "",
      taxCode: supplier?.taxCode ?? "",
      isActive: supplier?.isActive ?? true,
    },
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit(({ phone, email, address, taxCode, ...values }) =>
    submit(async () => {
      await saveSupplier({ ...values, phone: phone || null, email: email || null, address: address || null, taxCode: taxCode || null }, supplier?.id);
      toast.success(`Đã lưu ${values.name}`);
      await refresh();
      reset();
      onDone();
    }),
  );

  return (
    <Section title={supplier ? `Sửa ${supplier.name}` : "Thêm nhà cung cấp"}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Mã" required hint="Ngắn, không dấu, ví dụ NCC01" error={errors.code?.message} {...register("code")} />
        <TextField label="Tên" required error={errors.name?.message} {...register("name")} />
        <TextField label="Số điện thoại" type="tel" error={errors.phone?.message} {...register("phone")} />
        <TextField label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <TextField label="Địa chỉ" error={errors.address?.message} {...register("address")} />
        <TextField label="Mã số thuế" error={errors.taxCode?.message} {...register("taxCode")} />
        <label className="flex items-center gap-2">
          <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
          Đang dùng
        </label>
        <FormButtons label={supplier ? "Lưu" : "Thêm nhà cung cấp"} isSubmitting={isSubmitting} onCancel={supplier ? onDone : undefined} />
      </form>
    </Section>
  );
}
