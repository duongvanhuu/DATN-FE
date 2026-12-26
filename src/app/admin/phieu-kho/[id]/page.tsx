import type { Metadata } from "next";

import { StockDocScreen } from "@/features/inventory/admin/components/stock-doc-screen";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Phiếu kho" };
export const instant = false;

export default async function StockDocPage({ params }: PageProps<"/admin/phieu-kho/[id]">) {
  const { id } = await params;
  return (
    <>
      <AdminHeading title="Phiếu kho">
        <BackToList href="/admin/phieu-kho" />
      </AdminHeading>
      <StockDocScreen id={Number(id)} />
    </>
  );
}
