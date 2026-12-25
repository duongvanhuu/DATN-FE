import type { Metadata } from "next";

import { PolicyManager } from "@/features/content/admin/components/policy-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Chính sách" };
export const instant = false;

export default function PoliciesPage() {
  return (
    <>
      <AdminHeading title="Chính sách" />
      <PolicyManager />
    </>
  );
}
