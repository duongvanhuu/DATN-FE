"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { useLogout } from "@/features/account/hooks";
import { useUnreadCount } from "@/features/content/hooks";

const LINKS = [
  { href: "/tai-khoan", label: "Hồ sơ" },
  { href: "/tai-khoan/don-hang", label: "Đơn hàng" },
  { href: "/tai-khoan/diem", label: "Điểm tích luỹ" },
  { href: "/tai-khoan/yeu-thich", label: "Yêu thích" },
  { href: "/tai-khoan/bom", label: "Danh sách linh kiện" },
  { href: "/tai-khoan/thong-bao", label: "Thông báo" },
  { href: "/tai-khoan/ho-tro", label: "Hỗ trợ" },
  { href: "/tai-khoan/dia-chi", label: "Sổ địa chỉ" },
  { href: "/tai-khoan/bao-mat", label: "Bảo mật" },
];

/** Máy tính: cột bên trái. Điện thoại: một hàng ở trên cùng. */
export function AccountMenu() {
  const pathname = usePathname();
  const logout = useLogout();
  const unread = useUnreadCount();
  const nav = useRef<HTMLElement>(null);
  // Điện thoại: mục đang xem có thể nằm ngoài màn hình. Chỉ cuộn ngang trong thanh, không kéo cả trang
  useEffect(() => {
    const bar = nav.current;
    const current = bar?.querySelector<HTMLElement>('[aria-current="page"]');
    if (bar && current) bar.scrollLeft = current.offsetLeft - (bar.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);
  const item = "block w-full shrink-0 px-3 py-3 text-left whitespace-nowrap md:px-4";
  return (
    <nav ref={nav} aria-label="Tài khoản" className="no-scrollbar relative flex overflow-x-auto rounded-lg bg-card md:flex-col md:py-2">
      {LINKS.map(({ href, label }) => {
        const isCurrent = href === "/tai-khoan" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(item, "w-auto border-b-2 border-transparent hover:text-primary md:border-b-0 md:border-l-3", isCurrent && "border-primary font-bold text-primary")}
          >
            {label}
            {href === "/tai-khoan/thong-bao" && unread > 0 && ` (${unread})`}
          </Link>
        );
      })}
      <button type="button" onClick={() => logout.mutate()} disabled={logout.isPending} className={cn(item, "w-auto text-muted-foreground hover:text-primary md:border-l-3 md:border-transparent")}>
        Đăng xuất
      </button>
    </nav>
  );
}
