import type { Metadata } from "next";

import { CouponManager } from "@/features/promotion/admin/components/coupon-manager";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Mã giảm giá" };
export const instant = false;

export default function CouponsPage() {
  return (
    <>
      <AdminHeading title="Mã giảm giá" />
      <CouponManager />
    </>
  );
}
