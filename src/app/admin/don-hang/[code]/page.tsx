import type { Metadata } from "next";

import { OrderScreen } from "@/features/order/admin/components/order-screen";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Đơn hàng" };
export const instant = false;

export default async function OrderPage({ params }: PageProps<"/admin/don-hang/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Đơn hàng">
        <BackToList href="/admin/don-hang" />
      </AdminHeading>
      <OrderScreen key={code} code={code} />
    </>
  );
}
