import type { Metadata } from "next";

import { CategoryManager } from "@/features/catalog/admin/components/category-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Danh mục" };
export const instant = false;

export default function CategoriesPage() {
  return (
    <>
      <AdminHeading title="Danh mục" />
      <CategoryManager />
    </>
  );
}
