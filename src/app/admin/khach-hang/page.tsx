import type { Metadata } from "next";

import { CustomerList } from "@/features/account/admin/components/customer-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Khách hàng" };
export const instant = false;

export default function CustomersPage() {
  return (
    <>
      <AdminHeading title="Khách hàng" />
      <CustomerList />
    </>
  );
}
