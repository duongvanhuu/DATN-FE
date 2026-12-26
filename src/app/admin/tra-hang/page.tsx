import type { Metadata } from "next";

import { AdminReturnList } from "@/features/order/admin/components/admin-return-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Trả hàng" };
export const instant = false;

export default function ReturnsPage() {
  return (
    <>
      <AdminHeading title="Trả hàng" />
      <AdminReturnList />
    </>
  );
}
