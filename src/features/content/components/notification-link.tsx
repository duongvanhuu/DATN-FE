import { Bell } from "lucide-react";
import Link from "next/link";

import { UnreadBadge } from "./unread-badge";

/** Chuông ở đầu trang, chỉ có khi đã đăng nhập. Điện thoại thì số nằm ở mục Tài khoản của thanh đáy. */
export const NotificationLink = () => (
  <Link href="/tai-khoan/thong-bao" className="hidden h-11 items-center gap-3 px-1 text-[13px] font-bold whitespace-nowrap hover:text-highlight-light md:inline-flex">
    <span className="relative">
      <Bell size={25} strokeWidth={1.7} aria-hidden="true" />
      <span className="sr-only">Thông báo</span>
      <UnreadBadge />
    </span>
  </Link>
);
