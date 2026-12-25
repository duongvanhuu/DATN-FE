import type { Metadata } from "next";

import { ProductEditor } from "@/features/catalog/admin/components/product-editor";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToProducts } from "../_components/back-to-products";

export const metadata: Metadata = { title: "Thêm sản phẩm" };
export const instant = false;

/** `?tu=12` là nhân bản từ sản phẩm số 12. */
export default async function NewProductPage({ searchParams }: PageProps<"/admin/san-pham/moi">) {
  const { tu } = await searchParams;
  return (
    <>
      <AdminHeading title={tu ? "Nhân bản sản phẩm" : "Thêm sản phẩm"}>
        <BackToProducts />
      </AdminHeading>
      <ProductEditor copyFrom={Number(tu) || undefined} />
    </>
  );
}
