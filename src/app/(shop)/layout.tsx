import { Suspense } from "react";

import { getStore } from "@/features/content/server";

import { BottomNav } from "./_components/bottom-nav";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

export default async function ShopLayout({ children }: LayoutProps<"/">) {
  const store = await getStore();
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">{children}</main>
      <SiteFooter />
      <Suspense>
        <BottomNav hotline={store.hotline} />
      </Suspense>
    </>
  );
}
