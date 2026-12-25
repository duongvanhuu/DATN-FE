import type { Metadata } from "next";

import { SpecManager } from "@/features/catalog/admin/components/spec-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Thông số kỹ thuật" };
export const instant = false;

export default function SpecsPage() {
  return (
    <>
      <AdminHeading title="Thông số kỹ thuật" />
      <SpecManager />
    </>
  );
}
