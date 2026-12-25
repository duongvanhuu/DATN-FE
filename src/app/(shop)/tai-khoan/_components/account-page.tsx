import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type ReactNode, Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { withReturnTo } from "@/lib/return-to";

/** Chưa đăng nhập thì chuyển sang trang đăng nhập ngay ở server, không dựng nội dung. */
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

async function SignedInOnly({ path, children }: { path: string; children: ReactNode }) {
  if (!(await cookies()).has("access_token")) redirect(withReturnTo("/dang-nhap", path));
  return children;
}
