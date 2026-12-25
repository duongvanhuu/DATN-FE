import type { Metadata } from "next";

import { RevenueReport } from "@/features/report/components/revenue-report";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Báo cáo doanh thu" };
export const instant = false;

export default function ReportPage() {
  return (
    <>
      <AdminHeading title="Báo cáo doanh thu" />
      <RevenueReport />
    </>
  );
}
