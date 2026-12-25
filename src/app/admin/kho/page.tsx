import type { Metadata } from "next";

import { WarehouseManager } from "@/features/inventory/admin/components/warehouse-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Các kho" };
export const instant = false;

export default function WarehousesPage() {
  return (
    <>
      <AdminHeading title="Các kho" />
      <WarehouseManager />
    </>
  );
}
