"use client";

import { Fragment, useState } from "react";

import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { Permission, Role } from "@/lib/api-types";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { usePermissions, useRoles, useSaveRoles } from "../hooks";
import { groupPermissions } from "../permission-groups";

/** Backend khoá cứng hai điều này: quản trị viên luôn đủ quyền, và chỉ quản trị viên có quyền quản lý người dùng. */
const isFixed = (role: Role, permission: Permission) => role.code === "ADMIN" || permission.code === "user.manage";

export function RolePermissions() {
  const roles = useRoles();
  const permissions = usePermissions();
  const error = roles.error ?? permissions.error;
  if (error) return <FormError>{error.message}</FormError>;
  if (!roles.data || !permissions.data) return <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
  return <PermissionTable key={JSON.stringify(roles.data)} saved={roles.data} permissions={permissions.data} />;
}

function PermissionTable({ saved, permissions }: { saved: Role[]; permissions: Permission[] }) {
  const [roles, setRoles] = useState(saved);
  const save = useSaveRoles();
  const changed = roles.filter((role, i) => role !== saved[i]);
  useLeaveWarning(changed.length > 0 && !save.isPending);

  const toggle = (roleId: number, code: string, isOn: boolean) =>
    setRoles(
      roles.map((role, i) => {
        if (role.id !== roleId) return role;
        const before = saved[i]!;
        const next = { ...role, permissions: isOn ? [...role.permissions, code] : role.permissions.filter((p) => p !== code) };
        // Tích rồi bỏ tích lại như cũ thì không tính là có thay đổi
        return next.permissions.length === before.permissions.length && next.permissions.every((p) => before.permissions.includes(p)) ? before : next;
      }),
    );

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th scope="col">Quyền</th>
            {roles.map((role) => (
              <th scope="col" key={role.id} className="text-center!">
                {role.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groupPermissions(permissions).map((group) => (
            <Fragment key={group.label}>
              <tr>
                <th scope="colgroup" colSpan={roles.length + 1} className="border-t bg-muted text-foreground!">
                  {group.label}
                </th>
              </tr>
              {group.permissions.map((permission) => (
                <tr key={permission.code}>
                  <td>{permission.name}</td>
                  {roles.map((role) => (
                    <td key={role.id} className="text-center">
                      <input
                        type="checkbox"
                        aria-label={`${role.name}: ${permission.name}`}
                        checked={role.permissions.includes(permission.code)}
                        disabled={isFixed(role, permission)}
                        onChange={(e) => toggle(role.id, permission.code, e.target.checked)}
                        className="size-4 accent-primary disabled:opacity-50"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </Table>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button disabled={changed.length === 0 || save.isPending} onClick={() => save.mutate(changed)}>
          Lưu quyền
        </Button>
        <span className="text-muted-foreground">
          {changed.length > 0 ? `Đang sửa: ${changed.map((role) => role.name).join(", ")}` : "Đổi xong có tác dụng ngay với người đang đăng nhập."}
        </span>
      </div>
    </>
  );
}
