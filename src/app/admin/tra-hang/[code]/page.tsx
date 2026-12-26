import type { Metadata } from "next";

import { ReturnScreen } from "@/features/order/admin/components/return-screen";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Trả hàng" };
export const instant = false;

export default async function ReturnPage({ params }: PageProps<"/admin/tra-hang/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Trả hàng">
        <BackToList href="/admin/tra-hang" />
      </AdminHeading>
      <ReturnScreen key={code} code={code} />
    </>
  );
}
