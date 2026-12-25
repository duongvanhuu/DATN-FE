import type { Metadata } from "next";

import { BrandManager } from "@/features/catalog/admin/components/brand-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Thương hiệu" };
export const instant = false;

export default function BrandsPage() {
  return (
    <>
      <AdminHeading title="Thương hiệu" />
      <BrandManager />
    </>
  );
}
