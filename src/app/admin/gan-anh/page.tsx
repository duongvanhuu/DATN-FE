import type { Metadata } from "next";

import { BulkImages } from "@/features/catalog/admin/components/bulk-images";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Gắn ảnh" };
export const instant = false;

export default function BulkImagesPage() {
  return (
    <>
      <AdminHeading title="Gắn ảnh theo tên file" />
      <BulkImages />
    </>
  );
}
