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
          Địa chỉ có thể đã đổi, hoặc gõ thiếu vài chữ. Tìm món bạn cần ở ô dưới đây.
        </Notice>
        {/* Form thường, không cần JavaScript: trang này hiện cả khi phần còn lại của web hỏng */}
        <form action="/tim-kiem" role="search" className="mx-auto mt-3 flex max-w-xl gap-2 rounded-lg bg-card p-3">
          <input name="q" type="search" required aria-label="Tìm linh kiện" placeholder="Mã linh kiện, trị số, tên hàng" className="h-11 min-w-0 flex-1 rounded-md border border-input px-3 text-base md:text-sm" />
          <button type="submit" className={buttonVariants()}>
            Tìm
          </button>
        </form>
      </main>
    </>
  );
}
