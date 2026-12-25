import { type ReactNode, Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { SignedInOnly } from "@/features/account/components/signed-in-only";

export function AccountPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <h1 className="mb-3 text-xl font-bold">{title}</h1>
      <Suspense fallback={<SectionSkeleton />}>
        <SignedInOnly path={path}>{children}</SignedInOnly>
      </Suspense>
    </>
  );
}
