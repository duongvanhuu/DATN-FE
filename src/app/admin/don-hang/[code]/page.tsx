import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { OrderScreen } from "@/features/order/admin/components/order-screen";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Đơn hàng" };
export const instant = false;

export default async function OrderPage({ params }: PageProps<"/admin/don-hang/[code]">) {
  const { code } = await params;
  return (
    <>
      <AdminHeading title="Đơn hàng">
        <Link href="/admin/don-hang" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về danh sách
        </Link>
      </AdminHeading>
      <OrderScreen key={code} code={code} />
    </>
  );
}
