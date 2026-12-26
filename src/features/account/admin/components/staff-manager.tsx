"use client";

import { cn } from "cn";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Table } from "@/components/ui/table";
import { FormError, TextField } from "@/components/ui/text-field";
import type { Role, Staff, StaffInput } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { Section } from "../../components/section";
import { useMe } from "../../hooks";
import { createStaff, updateStaff, useRefreshStaff, useResetMfa, useRoles, useSetStaffStatus, useStaff } from "../hooks";
import { RolePicker } from "./role-picker";

export function StaffManager() {
  const staff = useStaff();
  const roles = useRoles();
  const [editing, setEditing] = useState<Staff | null>(null);
  const error = staff.error ?? roles.error;
  if (error) return <FormError>{error.message}</FormError>;
  if (!staff.data || !roles.data) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
      <Table>
        <thead>
          <tr>
            <th scope="col">Nhân viên</th>
            <th scope="col">Vai trò</th>
            <th scope="col">Xác thực 2 bước</th>
            <th scope="col">Đăng nhập gần nhất</th>
            <th scope="col" />
          </tr>
        </thead>
        <tbody>
          {staff.data.map((person) => (
            <StaffRow key={person.id} person={person} isEditing={person.id === editing?.id} onEdit={() => setEditing(person)} />
          ))}
        </tbody>
      </Table>
      <StaffForm key={editing?.id ?? "new"} person={editing} roles={roles.data} onDone={() => setEditing(null)} />
    </div>
  );
}

function StaffRow({ person, isEditing, onEdit }: { person: Staff; isEditing: boolean; onEdit: () => void }) {
  const isMyself = useMe().data?.id === person.id;
  const setStatus = useSetStaffStatus();
  const resetMfa = useResetMfa();
  const isLocked = person.status === "LOCKED";
  return (
    <tr className={cn(isEditing && "bg-primary-soft")}>
      <td>
        <span className={cn("font-medium", isLocked && "text-muted-foreground line-through")}>{person.fullName}</span>
        {isLocked && <span className="ml-2 text-[13px] text-buy">Đã khoá</span>}
        <span className="block text-[13px] text-muted-foreground">{[person.email, person.phone].filter(Boolean).join(", ")}</span>
      </td>
      <td className="whitespace-nowrap">
        {person.roles.map((role) => (
          <span key={role} className="block">
            {role}
          </span>
        ))}
      </td>
      <td className={cn(!person.mfaEnabled && "text-[#9a5b00]")}>{person.mfaEnabled ? "Đã bật" : "Chưa bật"}</td>
      <td className="whitespace-nowrap">{person.lastLoginAt ? formatDateTime(person.lastLoginAt) : "Chưa đăng nhập"}</td>
      <td className="whitespace-nowrap">
        <span className="flex justify-end gap-2">
          <Button variant="plain" size="sm" aria-label={`Sửa ${person.fullName}`} data-leave={isEditing ? undefined : true} onClick={onEdit}>
            Sửa
          </Button>
          {/* Backend không cho tự gỡ 2FA của mình; tự khoá mình thì chỉ có hại */}
          {!isMyself && person.mfaEnabled && (
            <ConfirmButton
              variant="plain"
              size="sm"
              title={`Gỡ xác thực 2 bước của ${person.fullName}?`}
              description="Chỉ làm khi người này mất cả điện thoại lẫn mã dự phòng. Họ bị đăng xuất khỏi mọi thiết bị và phải bật lại mới vào được trang quản trị."
              confirmLabel="Gỡ"
              onConfirm={() => resetMfa.mutate(person.id)}
            >
              Gỡ 2FA
            </ConfirmButton>
          )}
          {!isMyself &&
            (isLocked ? (
              <Button variant="plain" size="sm" onClick={() => setStatus.mutate({ id: person.id, status: "ACTIVE" })}>
                Mở khoá
              </Button>
            ) : (
              <ConfirmButton
                variant="plain"
                size="sm"
                title={`Khoá tài khoản của ${person.fullName}?`}
                description="Người này bị đăng xuất ngay khỏi mọi thiết bị và không đăng nhập được cho tới khi bạn mở khoá."
                confirmLabel="Khoá"
                onConfirm={() => setStatus.mutate({ id: person.id, status: "LOCKED" })}
              >
                Khoá
              </ConfirmButton>
            ))}
        </span>
      </td>
    </tr>
  );
}

function StaffForm({ person, roles, onDone }: { person: Staff | null; roles: Role[]; onDone: () => void }) {
  const refresh = useRefreshStaff();
  const { register, handleSubmit, setError, clearErrors, reset, control, formState } = useForm<StaffInput>({
    defaultValues: person ? { fullName: person.fullName, email: person.email, roleIds: person.roleIds } : { fullName: "", email: "", phone: "", roleIds: [] },
  });
  const { errors, isSubmitting, isDirty } = formState;
  useLeaveWarning(isDirty && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      if (person) {
        await updateStaff(person.id, { fullName: values.fullName, roleIds: values.roleIds });
        toast.success("Đã lưu nhân viên");
      } else {
        await createStaff(values);
        toast.success(`Đã gửi hướng dẫn đặt mật khẩu tới ${values.email}`);
      }
      await refresh();
      reset();
      onDone();
    }),
  );
  return (
    <Section title={person ? `Sửa ${person.fullName}` : "Thêm nhân viên"} description={person ? person.email : "Nhân viên nhận email hướng dẫn tự đặt mật khẩu."}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <TextField label="Họ tên" required error={errors.fullName?.message} {...register("fullName")} />
        {!person && (
          <>
            <TextField label="Email" type="email" required autoComplete="off" error={errors.email?.message} {...register("email")} />
            <TextField label="Số điện thoại" type="tel" autoComplete="off" error={errors.phone?.message} {...register("phone")} />
          </>
        )}
        <Controller
          control={control}
          name="roleIds"
          render={({ field }) => (
            <RolePicker
              roles={roles}
              value={field.value}
              onChange={(roleIds) => {
                clearErrors("roleIds");
                field.onChange(roleIds);
              }}
              error={errors.roleIds?.message}
            />
          )}
        />
        <div className="flex gap-2">
          <Button type="submit" disabled={isSubmitting}>
            {person ? "Lưu" : "Thêm nhân viên"}
          </Button>
          {person && (
            <Button variant="plain" onClick={onDone}>
              Thôi
            </Button>
          )}
        </div>
      </form>
    </Section>
  );
}
