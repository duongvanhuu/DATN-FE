"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";

const KEY = "admin-list:";

/** Khung quản trị gọi mỗi lần địa chỉ đổi, để nhớ bộ lọc, ô tìm và số trang nhân viên đang đặt ở từng danh sách. */
export function rememberList(pathname: string, search: string) {
  try {
    sessionStorage.setItem(KEY + pathname, search);
  } catch {
    // Trình duyệt chặn lưu thì thôi, nút vẫn về danh sách, chỉ là không còn bộ lọc
  }
}

/**
 * Về danh sách với đúng bộ lọc lúc rời đi. Nhân viên lọc "Chờ xác nhận", mở một đơn, bấm về mà mất bộ lọc
 * thì phải lọc lại sau mỗi đơn.
 */
export function BackToList({ href }: { href: string }) {
  const router = useRouter();
  return (
    <Link
      href={href}
      className={buttonVariants({ variant: "link", size: "inline" })}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return; // mở thẻ mới thì để trình duyệt lo
        let saved: string | null = null;
        try {
          saved = sessionStorage.getItem(KEY + href);
        } catch {
          // như trên
        }
        if (!saved) return;
        event.preventDefault();
        router.push(href + saved);
      }}
    >
      Về danh sách
    </Link>
  );
}
