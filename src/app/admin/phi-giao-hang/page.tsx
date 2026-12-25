import type { Metadata } from "next";

import { ShippingRateForm } from "@/features/order/admin/components/shipping-rate-form";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Phí giao hàng" };
export const instant = false;

export default function ShippingRatesPage() {
  return (
    <>
      <AdminHeading title="Phí giao hàng" />
      <ShippingRateForm />
    </>
  );
}
