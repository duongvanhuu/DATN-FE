"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import type { CustomerGroup, CustomerGroupInput } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { Section } from "../../components/section";
import { useCan } from "../../hooks";
import { customerGroupsKey, saveCustomerGroup, useCustomerGroups } from "../hooks";

export function CustomerGroupManager() {
  const { data: groups, error } = useCustomerGroups();
  const canWrite = useCan("customer.write");
  const [editing, setEditing] = useState<CustomerGroup | null>(null);
  if (error) return <FormError>{error.message}</FormError>;
  if (!groups) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="min-w-0">
        <Table>
          <thead>
            <tr>
              <th scope="col">Tên nhóm</th>
              <th scope="col">Mã</th>
              <th scope="col" className="text-right!">Số khách</th>
              <th scope="col">Trạng thái</th>
              {canWrite && <th scope="col" />}
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <tr key={group.id}>
                <td className="font-medium">
                  <Link href={`/admin/khach-hang?nhom=${group.id}`} className="text-link hover:underline">
                    {group.name}
                  </Link>
                </td>
                <td className="text-muted-foreground">{group.code}</td>
                <td className="text-right tabular-nums">{formatNumber(group.customerCount)}</td>
                <td className="whitespace-nowrap">{group.isActive ? "Đang dùng" : "Đã tắt"}</td>
                {canWrite && (
                  <td className="text-right">
                    <Button variant="plain" size="sm" aria-label={`Sửa ${group.name}`} data-leave={editing?.id === group.id ? undefined : true} onClick={() => setEditing(group)}>
                      Sửa
                    </Button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
        <p className="mt-2 text-[13px] text-muted-foreground">Giá riêng cho từng nhóm đặt ở phần Giá sỉ khi sửa sản phẩm.</p>
      </div>
      {canWrite && <GroupForm key={editing?.id ?? "new"} group={editing} onDone={() => setEditing(null)} />}
    </div>
  );
}

function GroupForm({ group, onDone }: { group: CustomerGroup | null; onDone: () => void }) {
  const refresh = useAfterSave(customerGroupsKey);
  const { register, handleSubmit, setError, reset, formState } = useForm<CustomerGroupInput>({
    defaultValues: group ? { code: group.code, name: group.name, isActive: group.isActive } : { code: "", name: "", isActive: true },
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await saveCustomerGroup(values, group?.id);
      toast.success(`Đã lưu nhóm ${values.name}`);
      await refresh();
      reset();
      onDone();
    }),
  );
  return (
    <Section title={group ? `Sửa ${group.name}` : "Thêm nhóm khách"}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Tên nhóm" required hint="Ví dụ Thợ sửa chữa, Trường học" error={errors.name?.message} {...register("name")} />
        <TextField label="Mã nhóm" required hint="Chữ không dấu, số và gạch dưới, ví dụ THO_SUA" error={errors.code?.message} {...register("code")} />
        <label className="flex items-start gap-2">
          <input type="checkbox" className="mt-0.5 size-4 accent-primary" {...register("isActive")} />
          <span>
            Đang dùng
            <span className="block text-[13px] text-muted-foreground">Tắt thì khách trong nhóm mua theo giá chung.</span>
          </span>
        </label>
        <FormButtons label={group ? "Lưu" : "Thêm nhóm"} isSubmitting={isSubmitting} onCancel={group ? onDone : undefined} />
      </form>
    </Section>
  );
}
