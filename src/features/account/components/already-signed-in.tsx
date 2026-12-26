"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { Button, buttonVariants } from "@/components/ui/button";

import { useLogout, useMe } from "../hooks";

/**
 * Đã đăng nhập mà mở lại trang đăng nhập thì nói rõ đang dùng tài khoản nào, không bày form như chưa đăng nhập.
 * Không tự chuyển trang: cookie còn mà phiên đã bị đóng thì trang kia lại đẩy về đây, thành vòng lặp.
 *
 * @param signedIn server thấy cookie đăng nhập lúc dựng trang. Vừa đăng nhập xong ở chính form này thì vẫn là false,
 *                 nên khung này không chớp lên trước khi chuyển trang
 */
export function AlreadySignedIn({ signedIn, returnTo, children }: { signedIn: boolean; returnTo: string; children: ReactNode }) {
  const me = useMe(signedIn);
  const logout = useLogout();
  if (!signedIn) return children;
  if (me.isLoading) return <div className="h-72 animate-pulse rounded-md bg-muted" />;
  if (!me.data) return children;
  return (
    <div className="flex flex-col gap-3">
      <p className="rounded-md bg-primary-soft px-3 py-2.5 leading-relaxed">
        Bạn đang đăng nhập với tài khoản <b className="font-medium break-all">{me.data.email}</b>.
      </p>
      <Link href={returnTo === "/" ? "/tai-khoan" : returnTo} className={buttonVariants({ size: "lg" })}>
        Tiếp tục với tài khoản này
      </Link>
      <Button variant="plain" size="lg" onClick={() => logout.mutate()} disabled={logout.isPending}>
        Đăng xuất để dùng tài khoản khác
      </Button>
    </div>
  );
}
