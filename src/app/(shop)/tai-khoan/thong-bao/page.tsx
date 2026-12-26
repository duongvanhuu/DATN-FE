import type { Metadata } from "next";

import { NotificationList } from "@/features/content/components/notification-list";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Thông báo" };

export default function NotificationsPage() {
  return (
    <AccountPage title="Thông báo" path="/tai-khoan/thong-bao">
      <NotificationList />
    </AccountPage>
  );
}
