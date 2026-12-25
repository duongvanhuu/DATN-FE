import type { Metadata } from "next";

import { OrderList } from "@/features/order/admin/components/order-list";

import { AdminHeading } from "../_components/admin-heading";
import { NewOrderLink } from "./_components/new-order-link";

export const metadata: Metadata = { title: "Đơn hàng" };
export const instant = false;

export default function OrdersPage() {
  return (
    <>
      <AdminHeading title="Đơn hàng">
        <NewOrderLink />
      </AdminHeading>
      <OrderList />
    </>
  );
}
