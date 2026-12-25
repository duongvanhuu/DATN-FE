import type { Metadata } from "next";

import { PaymentList } from "@/features/order/admin/components/payment-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Thanh toán" };
export const instant = false;

export default function PaymentsPage() {
  return (
    <>
      <AdminHeading title="Thanh toán" />
      <PaymentList />
    </>
  );
}
