import type { Metadata } from "next";

import { AuditLogList } from "@/features/content/admin/components/audit-log-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Nhật ký thao tác" };
export const instant = false;

export default function AuditLogPage() {
  return (
    <>
      <AdminHeading title="Nhật ký thao tác" />
      <AuditLogList />
    </>
  );
}
