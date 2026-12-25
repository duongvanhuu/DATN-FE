import type { Metadata } from "next";

import { NewDocLinks } from "@/features/inventory/admin/components/new-doc-links";
import { StockDocList } from "@/features/inventory/admin/components/stock-doc-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Phiếu kho" };
export const instant = false;

export default function StockDocsPage() {
  return (
    <>
      <AdminHeading title="Phiếu kho">
        <NewDocLinks />
      </AdminHeading>
      <StockDocList />
    </>
  );
}
