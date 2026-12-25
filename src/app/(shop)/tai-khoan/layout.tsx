import type { Metadata } from "next";

import { AccountMenu } from "./_components/account-menu";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AccountLayout({ children }: LayoutProps<"/tai-khoan">) {
  return (
    <div className="wrap grid gap-3 py-3 md:grid-cols-[220px_minmax(0,1fr)] md:items-start md:py-5">
      <AccountMenu />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
