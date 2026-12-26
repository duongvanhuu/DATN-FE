"use client";

import { CustomerScreen } from "@/features/account/admin/components/customer-screen";
import { CustomerOrders } from "@/features/order/admin/components/customer-orders";
import { PointAdjustment } from "@/features/promotion/admin/components/point-adjustment";

/** Trang khách hàng ghép từ ba khối: tài khoản, đơn hàng, khuyến mãi. */
export const Customer = ({ id }: { id: number }) => <CustomerScreen id={id} orders={<CustomerOrders customerId={id} />} Points={PointAdjustment} />;
