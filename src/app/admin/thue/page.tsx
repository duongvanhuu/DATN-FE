import type { Metadata } from "next";

import { TaxManager } from "@/features/catalog/admin/components/tax-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Thuế VAT" };
export const instant = false;

export default function TaxesPage() {
  return (
    <>
      <AdminHeading title="Thuế VAT" />
      <TaxManager />
    </>
  );
}
