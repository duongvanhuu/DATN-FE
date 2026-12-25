import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getStore } from "@/features/content/server";
import { NewOrderScreen } from "@/features/order/admin/components/new-order-form";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Tạo đơn" };
export const instant = false;

export default async function NewOrderPage() {
  const { paymentMethods } = await getStore();
  return (
    <>
      <AdminHeading title="Tạo đơn giúp khách">
        <Link href="/admin/don-hang" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <NewOrderScreen methods={paymentMethods} />
    </>
  );
}
