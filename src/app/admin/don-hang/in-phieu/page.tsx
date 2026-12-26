import type { Metadata } from "next";

import { PackingSlips } from "@/features/order/admin/components/packing-slips";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "In phiếu đóng gói" };
export const instant = false;

/** `?ma=DH261226000001,DH261226000002`: các đơn cần in. */
export default async function PackingSlipsPage({ searchParams }: PageProps<"/admin/don-hang/in-phieu">) {
  const { ma } = await searchParams;
  const codes = typeof ma === "string" ? [...new Set(ma.split(",").filter(Boolean))] : [];
  return (
    <>
      <div className="print:hidden">
        <AdminHeading title="In phiếu đóng gói">
          <BackToList href="/admin/don-hang" />
        </AdminHeading>
      </div>
      <PackingSlips codes={codes} />
    </>
  );
}
