import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { StockDocScreen } from "@/features/inventory/admin/components/stock-doc-screen";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Phiếu kho" };
export const instant = false;

export default async function StockDocPage({ params }: PageProps<"/admin/phieu-kho/[id]">) {
  const { id } = await params;
  return (
    <>
      <AdminHeading title="Phiếu kho">
        <Link href="/admin/phieu-kho" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <StockDocScreen id={Number(id)} />
    </>
  );
}
