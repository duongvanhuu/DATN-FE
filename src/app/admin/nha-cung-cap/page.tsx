import type { Metadata } from "next";

import { SupplierManager } from "@/features/inventory/admin/components/supplier-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Nhà cung cấp" };
export const instant = false;

export default function SuppliersPage() {
  return (
    <>
      <AdminHeading title="Nhà cung cấp" />
      <SupplierManager />
    </>
  );
}
