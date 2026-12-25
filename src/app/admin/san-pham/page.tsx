import type { Metadata } from "next";

import { ExcelButtons } from "@/features/catalog/admin/components/excel-buttons";
import { ProductList } from "@/features/catalog/admin/components/product-list";

import { AdminHeading } from "../_components/admin-heading";
import { AddProductLink } from "./_components/add-product-link";

export const metadata: Metadata = { title: "Sản phẩm" };
export const instant = false;

export default function ProductsPage() {
  return (
    <>
      <AdminHeading title="Sản phẩm">
        <span className="flex flex-wrap gap-2">
          <ExcelButtons />
          <AddProductLink />
        </span>
      </AdminHeading>
      <ProductList />
    </>
  );
}
