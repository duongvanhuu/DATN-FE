import type { Metadata } from "next";

import { WishlistPanel } from "@/features/catalog/components/wishlist-panel";

import { AccountPage } from "../_components/account-page";

export const metadata: Metadata = { title: "Yêu thích" };

export default function WishlistPage() {
  return (
    <AccountPage title="Yêu thích" path="/tai-khoan/yeu-thich">
      <WishlistPanel />
    </AccountPage>
  );
}
