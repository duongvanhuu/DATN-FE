import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { CustomerScreen } from "@/features/account/admin/components/customer-screen";
import { CustomerOrders } from "@/features/order/admin/components/customer-orders";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Khách hàng" };
export const instant = false;

export default async function CustomerPage({ params }: PageProps<"/admin/khach-hang/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  return (
    <>
      <AdminHeading title="Khách hàng">
        <Link href="/admin/khach-hang" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <CustomerScreen key={id} id={id} orders={<CustomerOrders customerId={id} />} />
    </>
  );
}
