import type { Metadata } from "next";

import { RedirectManager } from "@/features/content/admin/components/redirect-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Chuyển hướng link cũ" };
export const instant = false;

export default function RedirectsPage() {
  return (
    <>
      <AdminHeading title="Chuyển hướng link cũ" />
      <RedirectManager />
    </>
  );
}
