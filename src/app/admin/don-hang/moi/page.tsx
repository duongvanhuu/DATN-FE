import type { Metadata } from "next";

import { getStore } from "@/features/content/server";
import { NewOrderScreen } from "@/features/order/admin/components/new-order-form";

import { AdminHeading } from "../../_components/admin-heading";
import { BackToList } from "../../_components/back-to-list";

export const metadata: Metadata = { title: "Tạo đơn" };
export const instant = false;

export default async function NewOrderPage({ searchParams }: PageProps<"/admin/don-hang/moi">) {
  const [{ paymentMethods }, { khach }] = await Promise.all([getStore(), searchParams]);
  const customerId = Number(khach) || null;
  return (
    <>
      <AdminHeading title="Tạo đơn giúp khách">
        <BackToList href="/admin/don-hang" />
      </AdminHeading>
      <NewOrderScreen key={customerId} methods={paymentMethods} customerId={customerId} />
    </>
  );
}
