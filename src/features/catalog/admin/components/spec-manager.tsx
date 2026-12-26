"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { Table } from "@/components/ui/table";
import { FormError, SelectField, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { SpecDef, SpecDefInput } from "@/lib/api-types";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveSpecDefinition, specsKey, useSpecDefinitions } from "../hooks";

const TYPES: Record<SpecDef["dataType"], string> = { TEXT: "Chữ", NUMBER: "Một số", RANGE: "Khoảng số", BOOLEAN: "Có hoặc không" };

/** Kho thông số dùng chung. Danh mục nào cần thông số nào thì chọn ở trang Danh mục. */
export function SpecManager() {
  const { data: specs, error } = useSpecDefinitions();
  const canWrite = useCan("product.write");
  const [editing, setEditing] = useState<SpecDef | null>(null);
  if (error) return <FormError>{error.message}</FormError>;
  if (!specs) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <Table>
        <thead>
          <tr>
            <th scope="col">Tên</th>
            <th scope="col">Mã</th>
            <th scope="col">Kiểu</th>
            <th scope="col">Đơn vị</th>
            <th scope="col">Bộ lọc</th>
            {canWrite && <th scope="col" />}
          </tr>
        </thead>
        <tbody>
          {specs.map((spec) => (
            <tr key={spec.id}>
              <td className="font-medium">{spec.name}</td>
              <td className="text-muted-foreground">{spec.code}</td>
              <td className="whitespace-nowrap">{TYPES[spec.dataType]}</td>
              <td>{spec.unit}</td>
              <td className="whitespace-nowrap">{spec.isFilterable ? "Có hiện" : "Không"}</td>
              {canWrite && (
                <td className="text-right">
                  <Button variant="plain" size="sm" aria-label={`Sửa ${spec.name}`} data-leave={editing?.id === spec.id ? undefined : true} onClick={() => setEditing(spec)}>
                    Sửa
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      {canWrite && <SpecForm key={editing?.id ?? "new"} spec={editing} onDone={() => setEditing(null)} />}
    </div>
  );
}

type Values = Required<SpecDefInput>;

function SpecForm({ spec, onDone }: { spec: SpecDef | null; onDone: () => void }) {
  const refresh = useAfterSave(specsKey);
  const { register, handleSubmit, setError, control, reset, formState } = useForm<Values>({
    defaultValues: spec ? { code: spec.code, name: spec.name, dataType: spec.dataType, unit: spec.unit ?? "", isFilterable: spec.isFilterable } : { code: "", name: "", dataType: "TEXT", unit: "", isFilterable: true },
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const dataType = useWatch({ control, name: "dataType" });
  const hasUnit = dataType === "NUMBER" || dataType === "RANGE";

  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await saveSpecDefinition({ ...values, unit: hasUnit && values.unit ? values.unit : undefined }, spec?.id);
      toast.success(`Đã lưu thông số ${values.name}`);
      await refresh();
      reset();
      onDone();
    }),
  );
  return (
    <Section title={spec ? `Sửa ${spec.name}` : "Thêm thông số"}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Tên" required hint="Khách đọc tên này, ví dụ Điện áp chịu được" error={errors.name?.message} {...register("name")} />
        <TextField label="Mã" required hint="Chữ thường không dấu và gạch dưới, ví dụ dien_ap. Cột trong file Excel là TS_dien_ap" error={errors.code?.message} {...register("code")} />
        <SelectField label="Kiểu" required hint={spec ? "Đã có sản phẩm dùng thì không đổi được" : undefined} error={errors.dataType?.message} {...register("dataType")}>
          {Object.entries(TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        {hasUnit && <TextField label="Đơn vị" hint="Ví dụ V, mA, mm" error={errors.unit?.message} {...register("unit")} />}
        <label className="flex items-center gap-2">
          <input type="checkbox" className="size-4 accent-primary" {...register("isFilterable")} />
          Hiện trong bộ lọc ở cửa hàng
        </label>
        <FormButtons label={spec ? "Lưu" : "Thêm thông số"} isSubmitting={isSubmitting} onCancel={spec ? onDone : undefined} />
      </form>
    </Section>
  );
}
