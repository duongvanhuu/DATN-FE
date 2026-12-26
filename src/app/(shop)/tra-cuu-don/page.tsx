import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { OrderLookup } from "@/features/order/components/order-lookup";

export const metadata: Metadata = {
  title: "Tra cứu đơn hàng",
  description: "Nhập mã đơn và số điện thoại đặt hàng để xem đơn đang ở đâu, không cần đăng nhập.",
  alternates: { canonical: "/tra-cuu-don" },
};

export default function OrderLookupPage() {
  return (
    <>
      <Breadcrumbs steps={[{ name: "Tra cứu đơn hàng" }]} />
      {/* Trang chỉ có một form ngắn: thu thành cột hẹp ở giữa để tiêu đề và form cùng một trục */}
      <div className="wrap max-w-[584px] pb-4">
        <h1 className="mb-1 text-xl font-bold">Tra cứu đơn hàng</h1>
        <p className="mb-3 text-muted-foreground">Mã đơn nằm trong email đặt hàng, bắt đầu bằng DH.</p>
        <OrderLookup />
      </div>
    </>
  );
}
