import type { Metadata } from "next";

import { MyOrders } from "@/features/order/components/my-orders";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Đơn hàng của tôi" };

export default function MyOrdersPage() {
  return (
    <AccountPage title="Đơn hàng của tôi" path="/tai-khoan/don-hang">
      <MyOrders />
    </AccountPage>
  );
}
