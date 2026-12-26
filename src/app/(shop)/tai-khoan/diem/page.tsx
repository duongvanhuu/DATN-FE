import type { Metadata } from "next";

import { getStore } from "@/features/content/server";
import { PointsPanel } from "@/features/promotion/components/points-panel";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Điểm tích luỹ" };

export default async function PointsPage() {
  const { loyalty } = await getStore();
  return (
    <AccountPage title="Điểm tích luỹ" path="/tai-khoan/diem">
      <PointsPanel rules={loyalty} />
    </AccountPage>
  );
}
