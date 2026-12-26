import type { Metadata } from "next";

import { MyTickets } from "@/features/content/components/my-tickets";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Yêu cầu hỗ trợ" };

export default function MyTicketsPage() {
  return (
    <AccountPage title="Yêu cầu hỗ trợ" path="/tai-khoan/ho-tro">
      <MyTickets />
    </AccountPage>
  );
}
