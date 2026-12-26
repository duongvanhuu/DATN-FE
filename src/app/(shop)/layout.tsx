import { cookies } from "next/headers";
import { Suspense } from "react";

import { UnreadBadge } from "@/features/content/components/unread-badge";
import { getStore } from "@/features/content/server";

import { BottomNav } from "./_components/bottom-nav";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

export default async function ShopLayout({ children }: LayoutProps<"/">) {
  const store = await getStore();
  return (
    <>
      <SiteHeader />
      {/* Cao ít nhất một màn hình: chân trang luôn bắt đầu dưới mép màn, nội dung tải xong không đẩy nó nhảy trước mắt khách */}
      <main id="noi-dung" className="brand-headings min-h-dvh">
        {children}
      </main>
      <SiteFooter />
      <Suspense>
        <BottomNav
          hotline={store.hotline}
          unread={
            <Suspense>
              <MemberUnread />
            </Suspense>
          }
        />
      </Suspense>
    </>
  );
}

/** Khách vãng lai không có thông báo, nên không hỏi backend. */
async function MemberUnread() {
  return (await cookies()).has("access_token") && <UnreadBadge className="border-card bg-buy text-white" />;
}
