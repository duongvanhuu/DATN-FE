import type { Metadata } from "next";

import { SecurityPanel } from "@/features/account/components/security-panel";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Bảo mật" };

export default function SecurityPage() {
  return (
    <AccountPage title="Bảo mật" path="/tai-khoan/bao-mat">
      <SecurityPanel />
    </AccountPage>
  );
}
