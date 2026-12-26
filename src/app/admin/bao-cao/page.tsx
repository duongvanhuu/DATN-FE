import type { Metadata } from "next";

import { Analysis } from "@/features/report/components/analysis/analysis";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Phân tích" };
export const instant = false;

export default function AnalysisPage() {
  return (
    <>
      <AdminHeading title="Phân tích" />
      <Analysis />
    </>
  );
}
