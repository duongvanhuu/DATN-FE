import type { Metadata } from "next";

import { AddressBook } from "@/features/account/components/address-book";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Sổ địa chỉ" };

export default function AddressBookPage() {
  return (
    <AccountPage title="Sổ địa chỉ" path="/tai-khoan/dia-chi">
      <AddressBook />
    </AccountPage>
  );
}
