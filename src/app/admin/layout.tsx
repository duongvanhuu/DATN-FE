import type { Metadata } from "next";
import { Suspense } from "react";

import { SignedInOnly } from "@/features/account/components/signed-in-only";

import { AdminShell } from "./_components/admin-shell";

export const metadata: Metadata = {
  title: { default: "Quản trị", template: "%s | Quản trị Bốn Vạch" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense>
      <SignedInOnly path="/admin">
        <AdminShell>{children}</AdminShell>
      </SignedInOnly>
    </Suspense>
  );
}
