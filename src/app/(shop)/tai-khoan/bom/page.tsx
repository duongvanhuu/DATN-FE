import type { Metadata } from "next";

import { BomPanel } from "@/features/order/components/bom-panel";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Danh sách linh kiện" };

export default function BomsPage() {
  return (
    <AccountPage title="Mua theo danh sách linh kiện" path="/tai-khoan/bom">
      <BomPanel />
    </AccountPage>
  );
}
