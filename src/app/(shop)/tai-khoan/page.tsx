import type { Metadata } from "next";

import { ProfilePanel } from "@/features/account/components/profile-panel";

import { AccountPage } from "./_components/account-page";

export const metadata: Metadata = { title: "Hồ sơ" };

export default function ProfilePage() {
  return (
    <AccountPage title="Hồ sơ" path="/tai-khoan">
      <ProfilePanel />
    </AccountPage>
  );
}
