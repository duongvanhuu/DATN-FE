"use client";

import Link from "next/link";

import { Logo } from "@/components/logo";
import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";

/** Lỗi ở những trang không có trang lỗi riêng, như đăng nhập khi máy chủ không trả lời. */
export default function RootError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <>
      <header className="bg-primary text-white">
        <div className="wrap py-3">
          <Link href="/" aria-label="Bốn Vạch, về trang chủ">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="wrap py-6">
        <Notice
          title="Trang này đang gặp lỗi"
          action={
            <>
              <Button onClick={() => retry()}>Thử lại</Button>
              <Link href="/" className={buttonVariants({ variant: "plain" })}>
                Về trang chủ
              </Link>
            </>
          }
        >
          Cửa hàng chưa lấy được dữ liệu. Thử lại sau vài giây.
        </Notice>
      </main>
    </>
  );
}
