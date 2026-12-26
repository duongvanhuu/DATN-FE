import type { Metadata } from "next";
import { Suspense } from "react";

import { AccountMenu } from "./_components/account-menu";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AccountLayout({ children }: LayoutProps<"/tai-khoan">) {
  return (
    <div className="wrap grid gap-3 py-3 md:grid-cols-[220px_minmax(0,1fr)] md:items-start md:py-5">
      {/* Trang chi tiết đơn có mã đơn trong địa chỉ, nên lúc dựng sẵn chưa biết mục nào đang mở */}
      <Suspense fallback={<div className="h-11 rounded-lg bg-card md:h-86" />}>
        <AccountMenu />
      </Suspense>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
