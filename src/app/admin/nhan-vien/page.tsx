import type { Metadata } from "next";

import { StaffManager } from "@/features/account/admin/components/staff-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Nhân viên" };
export const instant = false;

export default function StaffPage() {
  return (
    <>
      <AdminHeading title="Nhân viên" />
      <StaffManager />
    </>
  );
}
