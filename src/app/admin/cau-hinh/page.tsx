import type { Metadata } from "next";

import { SettingForm } from "@/features/content/admin/components/setting-form";

import { AdminHeading } from "../_components/admin-heading";

export const metadata: Metadata = { title: "Cấu hình" };
export const instant = false;

export default function SettingsPage() {
  return (
    <>
      <AdminHeading title="Cấu hình" />
      <SettingForm />
    </>
  );
}
