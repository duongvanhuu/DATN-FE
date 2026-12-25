import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { withReturnTo } from "@/lib/return-to";

/** Chưa đăng nhập thì chuyển sang trang đăng nhập ngay ở server, không dựng nội dung. Phải đặt trong `<Suspense>` vì đọc cookie. */
export async function SignedInOnly({ path, children }: { path: string; children: ReactNode }) {
  if (!(await cookies()).has("access_token")) redirect(withReturnTo("/dang-nhap", path));
  return children;
}
