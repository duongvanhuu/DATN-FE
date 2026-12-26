"use client";

import { cn } from "cn";
import { House, LayoutGrid, Phone, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const LINKS = [
  { href: "/", label: "Trang chủ", icon: House },
  { href: "/danh-muc", label: "Danh mục", icon: LayoutGrid },
  { href: "/gio-hang", label: "Giỏ hàng", icon: ShoppingCart },
  { href: "/tai-khoan", label: "Tài khoản", icon: UserRound },
];

/**
 * Thanh đáy, chỉ có trên điện thoại. Trang sản phẩm và giỏ hàng có thanh mua riêng ở đáy nên ẩn đi.
 *
 * @param unread số thông báo chưa đọc, hiện ở mục Tài khoản
 */
export function BottomNav({ hotline, unread }: { hotline: string; unread: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/san-pham/") || pathname === "/gio-hang") return null;
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px]";
  return (
    <nav aria-label="Thanh điều hướng" className="fixed inset-x-0 bottom-0 z-30 flex border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      {LINKS.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined} className={cn(item, isCurrent(href) && "font-bold text-primary")}>
          <span className="relative">
            <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            {href === "/tai-khoan" && unread}
          </span>
          {label}
        </Link>
      ))}
      <a href={`tel:${hotline}`} className={item}>
        <Phone size={21} strokeWidth={1.8} aria-hidden="true" />
        Gọi mua
      </a>
    </nav>
  );
}
