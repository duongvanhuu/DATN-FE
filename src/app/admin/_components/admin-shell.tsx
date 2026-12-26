"use client";

import { cn } from "cn";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Logo } from "@/components/logo";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { useLogout, useRequiredMe } from "@/features/account/hooks";
import { NotificationBell } from "@/features/content/admin/components/notification-bell";
import { useTodo } from "@/features/report/hooks";
import { formatNumber } from "@/lib/format";

import { allowedGroups } from "./admin-links";
import { rememberList } from "./back-to-list";
import { menuCounts } from "./menu-counts";

/** Khung trang quản trị. Chặn khách hàng, và chặn nhân viên chưa bật xác thực 2 bước vì backend cũng từ chối họ. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { me, error } = useRequiredMe();
  const logout = useLogout();
  const search = useSearchParams().toString();
  useEffect(() => rememberList(pathname, search && `?${search}`), [pathname, search]);
  // Dưới 1024px menu thu lại thành một nút, để bảng được dùng hết bề ngang
  const [isMenuOpen, setMenuOpen] = useState(false);

  const blocked = error ? (
    <Notice title="Không tải được tài khoản">{error.message}</Notice>
  ) : me?.userType === "CUSTOMER" ? (
    <Notice title="Trang này chỉ dành cho nhân viên" action={<HomeLink />} />
  ) : me && !me.mfaEnabled ? (
    <Notice
      title="Bật xác thực 2 bước trước đã"
      action={
        <Link href="/tai-khoan/bao-mat" className={buttonVariants()}>
          Tới trang bảo mật
        </Link>
      }
    >
      Tài khoản nhân viên sửa được giá và xem được thông tin khách, nên bắt buộc có thêm mã trên điện thoại.
    </Notice>
  ) : null;

  const hasMenu = Boolean(me) && !blocked;
  const canCount = hasMenu && me!.permissions.includes("dashboard.view");
  const { data: todo, refetch: recount } = useTodo(canCount);
  // Vừa xử lý xong một việc rồi sang trang khác thì số trên menu phải theo kịp, không đợi tới lượt tự tải lại
  useEffect(() => {
    if (canCount) void recount();
  }, [pathname, canCount, recount]);
  const counts = todo ? menuCounts(todo) : {};
  // Menu dài hơn màn hình laptop: mở trang nào thì cuộn menu cho mục của trang đó nằm giữa, không thì không thấy mình đang ở đâu
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>("[aria-current=page]");
    if (nav && current) nav.scrollTop = current.offsetTop - (nav.clientHeight - current.offsetHeight) / 2;
  }, [pathname, hasMenu]);
  return (
    <div className="min-h-dvh">
      <a href="#noi-dung" className="sr-only z-50 rounded-md bg-card px-4 py-3 focus:not-sr-only focus:absolute focus:top-1.5 focus:left-2.5">
        Tới nội dung
      </a>
      <header className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-1 bg-primary px-3 py-2 text-white md:px-5 print:hidden">
        {hasMenu && (
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="menu-quan-tri"
            onClick={() => setMenuOpen(!isMenuOpen)}
            className="-ml-1.5 inline-flex h-10 items-center gap-1.5 rounded-md px-2 font-medium hover:bg-primary-dark lg:hidden"
          >
            {isMenuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            Menu
          </button>
        )}
        <Link href="/admin" aria-label="Quản trị Bốn Vạch">
          <Logo tagline={false} />
        </Link>
        <span className="rounded-sm bg-primary-dark px-2 py-0.5 text-xs max-sm:hidden">Quản trị</span>
        <span className="ml-auto flex items-center gap-4 text-[13px] max-sm:gap-3">
          {hasMenu && <NotificationBell />}
          <Link href="/admin/huong-dan" className="hover:underline">
            Hướng dẫn
          </Link>
          <Link href="/" className="hover:underline">
            Xem cửa hàng
          </Link>
          {me && (
            <Link href="/tai-khoan" className="hidden hover:underline sm:inline">
              {me.fullName}
            </Link>
          )}
          <button type="button" onClick={() => logout.mutate()} disabled={logout.isPending} className="hover:underline">
            Đăng xuất
          </button>
        </span>
      </header>
      {blocked || !me ? (
        <main id="noi-dung" className="wrap py-6">
          {blocked ?? <div className="h-72 animate-pulse rounded-lg bg-card" />}
        </main>
      ) : (
        <div className="lg:grid lg:min-h-[calc(100dvh-56px)] lg:grid-cols-[190px_minmax(0,1fr)] print:block">
          <div className={cn("border-b bg-card lg:block lg:border-r lg:border-b-0 print:hidden", !isMenuOpen && "max-lg:hidden")}>
            {/* Dính trên cùng và cuộn riêng: bảng dài mấy thì nhóm "Cửa hàng" ở cuối menu vẫn với tới được.
                Cao tối đa bằng màn hình trừ thanh đầu 56px, không thì lúc trang chưa cuộn, mục cuối menu nằm dưới mép màn */}
            <nav ref={navRef} id="menu-quan-tri" aria-label="Quản trị" className="gap-x-2 p-2 max-lg:columns-2 sm:max-lg:columns-3 lg:sticky lg:top-0 lg:max-h-[calc(100dvh-56px)] lg:overflow-y-auto lg:px-0">
              {allowedGroups(me.permissions).map(({ title, links }) => (
                <div key={title} className="mb-2 flex break-inside-avoid flex-col">
                  <span className="px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground lg:px-5">{title}</span>
                  {links.map(({ href, label }) => {
                    // Mọi trang đều nằm dưới /admin, nên Tổng quan phải trùng hẳn
                    const isCurrent = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
                    return (
                      <Link
                        key={href}
                        href={href}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={cn("flex items-center justify-between gap-2 rounded-md px-3 py-2.5 hover:text-primary lg:rounded-none lg:px-5 lg:py-2", isCurrent && "bg-primary-soft font-bold text-primary")}
                      >
                        {label}
                        {!!counts[href] && (
                          <span className="min-w-6 rounded-full bg-primary px-1.5 text-center text-xs leading-5 font-bold text-white tabular-nums">
                            {formatNumber(counts[href])}
                            <span className="sr-only"> việc đang chờ</span>
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>
          <main id="noi-dung" className="min-w-0 p-3 md:p-5 print:p-0">
            {children}
          </main>
        </div>
      )}
    </div>
  );
}

const HomeLink = () => (
  <Link href="/" className={buttonVariants()}>
    Về trang chủ
  </Link>
);
