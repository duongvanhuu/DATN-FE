import type { Metadata } from "next";

import { RefundList } from "@/features/order/admin/components/refund-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Hoàn tiền" };
export const instant = false;

export default function RefundsPage() {
  return (
    <>
      <AdminHeading title="Hoàn tiền" />
      <RefundList />
    </>
  );
}
