import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ProductList } from "@/features/catalog/admin/components/product-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Sản phẩm" };
export const instant = false;

export default function ProductsPage() {
  return (
    <>
      <AdminHeading title="Sản phẩm">
        <Link href="/admin/san-pham/moi" className={buttonVariants()}>
          Thêm sản phẩm
        </Link>
      </AdminHeading>
      <ProductList />
    </>
  );
}
