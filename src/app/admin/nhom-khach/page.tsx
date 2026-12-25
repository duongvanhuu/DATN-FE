import type { Metadata } from "next";

import { CustomerGroupManager } from "@/features/account/admin/components/customer-group-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Nhóm khách" };
export const instant = false;

export default function CustomerGroupsPage() {
  return (
    <>
      <AdminHeading title="Nhóm khách" />
      <CustomerGroupManager />
    </>
  );
}
