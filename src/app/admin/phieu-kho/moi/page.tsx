import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { NewStockDoc } from "@/features/inventory/admin/components/stock-doc-screen";
import { DOC_TYPE, DOC_TYPES } from "@/features/inventory/admin/stock-doc";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Lập phiếu kho" };
export const instant = false;

/** `?loai=PURCHASE&kho=1&mon=R-10K:400,C-104:0`: loại phiếu, kho, và món chọn sẵn từ trang Tồn kho. */
export default async function NewStockDocPage({ searchParams }: PageProps<"/admin/phieu-kho/moi">) {
  const { loai, kho, mon } = await searchParams;
  const type = DOC_TYPES.find((t) => t === loai) ?? "PURCHASE";
  return (
    <>
      <AdminHeading title={`Lập phiếu ${DOC_TYPE[type].toLowerCase()}`}>
        <Link href="/admin/phieu-kho" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <NewStockDoc type={type} warehouseId={Number(kho) || undefined} items={typeof mon === "string" ? mon : undefined} />
    </>
  );
}
