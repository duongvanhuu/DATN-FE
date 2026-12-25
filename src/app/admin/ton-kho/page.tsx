import type { Metadata } from "next";

import { InventoryList } from "@/features/inventory/admin/components/inventory-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Tồn kho" };
export const instant = false;

export default function InventoryPage() {
  return (
    <>
      <AdminHeading title="Tồn kho" />
      <InventoryList />
    </>
  );
}
