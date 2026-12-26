"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import { LocationFields } from "@/features/account/components/location-fields";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { Warehouse } from "@/lib/api-types";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveWarehouse, useWarehouses } from "../hooks";

export function WarehouseManager() {
  const { data: warehouses, error } = useWarehouses();
  const canWrite = useCan("inventory.write");
  const [editing, setEditing] = useState<Warehouse | null>(null);
  if (error) return <FormError>{error.message}</FormError>;
  if (!warehouses) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <Table>
        <thead>
          <tr>
            <th scope="col">Mã</th>
            <th scope="col">Tên kho</th>
            <th scope="col">Dùng để</th>
            <th scope="col">Trạng thái</th>
            {canWrite && <th scope="col" />}
          </tr>
        </thead>
        <tbody>
          {warehouses.map((warehouse) => (
            <tr key={warehouse.id}>
              <td className="font-medium whitespace-nowrap">{warehouse.code}</td>
              <td>
                {warehouse.name}
                {warehouse.street && <span className="block text-[13px] text-muted-foreground">{warehouse.street}</span>}
              </td>
              <td>{[warehouse.isDefaultOnline && "Xuất đơn online", warehouse.allowPickup && "Khách tới lấy"].filter(Boolean).join(", ") || "Chỉ chứa hàng"}</td>
              <td className="whitespace-nowrap">{warehouse.isActive ? "Đang dùng" : "Đã tắt"}</td>
              {canWrite && (
                <td className="text-right">
                  <Button variant="plain" size="sm" aria-label={`Sửa ${warehouse.name}`} data-leave={editing?.id === warehouse.id ? undefined : true} onClick={() => setEditing(warehouse)}>
                    Sửa
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      {canWrite && <WarehouseForm key={editing?.id ?? "new"} warehouse={editing} onDone={() => setEditing(null)} />}
    </div>
  );
}

type Values = { code: string; name: string; phone: string; provinceId: number; wardId: number; street: string; isDefaultOnline: boolean; allowPickup: boolean; isActive: boolean };

const EMPTY: Values = { code: "", name: "", phone: "", provinceId: 0, wardId: 0, street: "", isDefaultOnline: false, allowPickup: false, isActive: true };

function WarehouseForm({ warehouse, onDone }: { warehouse: Warehouse | null; onDone: () => void }) {
  const refresh = useAfterSave(["admin", "warehouses"]);
  const { register, handleSubmit, setError, setValue, control, reset, formState } = useForm<Values>({
    defaultValues: warehouse
      ? { ...warehouse, phone: warehouse.phone ?? "", provinceId: warehouse.provinceId ?? 0, wardId: warehouse.wardId ?? 0, street: warehouse.street ?? "" }
      : EMPTY,
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const [provinceId, wardId] = useWatch({ control, name: ["provinceId", "wardId"] });

  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      const { code, name, phone, street, isDefaultOnline, allowPickup, isActive } = values;
      await saveWarehouse(
        {
          code,
          name,
          phone: phone || null,
          street: street || null,
          provinceId: values.provinceId || null,
          wardId: values.wardId || null,
          isDefaultOnline: isDefaultOnline || warehouse?.isDefaultOnline,
          allowPickup,
          isActive,
          ghnShopId: warehouse?.ghnShopId,
        },
        warehouse?.id,
      );
      toast.success(`Đã lưu kho ${name}`);
      await refresh();
      reset();
      onDone();
    }),
  );

  return (
    <Section title={warehouse ? `Sửa ${warehouse.name}` : "Thêm kho"}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Mã kho" required hint="Ngắn, không dấu, ví dụ HN01" error={errors.code?.message} {...register("code")} />
        <TextField label="Tên kho" required error={errors.name?.message} {...register("name")} />
        <TextField label="Số điện thoại" type="tel" error={errors.phone?.message} {...register("phone")} />
        <LocationFields
          required={false}
          provinceId={provinceId}
          wardId={wardId}
          province={register("provinceId", { setValueAs: Number, onChange: () => setValue("wardId", 0) })}
          ward={register("wardId", { setValueAs: Number })}
          errors={errors}
        />
        <TextField label="Số nhà, tên đường" error={errors.street?.message} {...register("street")} />
        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-2">
            {/* Luôn phải có đúng một kho xuất đơn online nên không bỏ tích được, chỉ chuyển sang kho khác */}
            <input type="checkbox" disabled={warehouse?.isDefaultOnline} className="mt-0.5 size-4 accent-primary" {...register("isDefaultOnline")} />
            <span>
              Xuất hàng cho đơn online
              {warehouse?.isDefaultOnline && <span className="block text-[13px] text-muted-foreground">Muốn đổi thì mở kho khác và tích ô này.</span>}
            </span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 accent-primary" {...register("allowPickup")} />
            Cho khách tới lấy
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 accent-primary" {...register("isActive")} />
            Đang dùng
          </label>
        </div>
        <FormButtons label={warehouse ? "Lưu" : "Thêm kho"} isSubmitting={isSubmitting} onCancel={warehouse ? onDone : undefined} />
      </form>
    </Section>
  );
}
