import type { Metadata } from "next";
import Link from "next/link";

import { Logo } from "@/components/logo";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

/** Địa chỉ gõ sai hẳn. Sản phẩm, danh mục không còn thì dùng not-found trong (shop), có đủ đầu trang. */
export default function RootNotFound() {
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
          title="Không tìm thấy trang này"
          action={
            <>
              <Link href="/" className={buttonVariants()}>
                Về trang chủ
              </Link>
              <Link href="/danh-muc" className={buttonVariants({ variant: "plain" })}>
                Xem danh mục
              </Link>
            </>
          }
        >
          Địa chỉ có thể đã đổi, hoặc gõ thiếu vài chữ.
        </Notice>
      </main>
    </>
  );
}
