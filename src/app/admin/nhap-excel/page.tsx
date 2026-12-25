import type { Metadata } from "next";

import { ImportHistory } from "@/features/catalog/admin/components/import-history";
import { ImportUpload } from "@/features/catalog/admin/components/import-upload";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Nhập Excel" };
export const instant = false;

export default function ImportsPage() {
  return (
    <>
      <AdminHeading title="Nhập sản phẩm từ Excel" />
      <ImportUpload />
      <ImportHistory />
    </>
  );
}
