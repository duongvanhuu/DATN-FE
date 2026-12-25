import type { Metadata } from "next";

import { RolePermissions } from "@/features/account/admin/components/role-permissions";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Vai trò và quyền" };
export const instant = false;

export default function RolesPage() {
  return (
    <>
      <AdminHeading title="Vai trò và quyền" />
      <RolePermissions />
    </>
  );
}
