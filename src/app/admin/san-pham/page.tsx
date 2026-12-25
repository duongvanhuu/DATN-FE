import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ExcelButtons } from "@/features/catalog/admin/components/excel-buttons";
import { ProductList } from "@/features/catalog/admin/components/product-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Sản phẩm" };
export const instant = false;

export default function ProductsPage() {
  return (
    <>
      <AdminHeading title="Sản phẩm">
        <span className="flex flex-wrap gap-2">
          <ExcelButtons />
          <Link href="/admin/san-pham/moi" className={buttonVariants()}>
            Thêm sản phẩm
          </Link>
        </span>
      </AdminHeading>
      <ProductList />
    </>
  );
}
