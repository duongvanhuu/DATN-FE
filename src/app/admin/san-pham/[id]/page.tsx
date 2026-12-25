import type { Metadata } from "next";

import { ProductEditor } from "@/features/catalog/admin/components/product-editor";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToProducts } from "../_components/back-to-products";

export const metadata: Metadata = { title: "Sửa sản phẩm" };
export const instant = false;

export default async function EditProductPage({ params }: PageProps<"/admin/san-pham/[id]">) {
  const { id } = await params;
  return (
    <>
      <AdminHeading title="Sửa sản phẩm">
        <BackToProducts />
      </AdminHeading>
      <ProductEditor productId={Number(id)} />
    </>
  );
}
