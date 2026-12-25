import type { Metadata } from "next";

import { ShipmentList } from "@/features/order/admin/components/shipment-list";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Vận đơn" };
export const instant = false;

export default function ShipmentsPage() {
  return (
    <>
      <AdminHeading title="Vận đơn" />
      <ShipmentList />
    </>
  );
}
