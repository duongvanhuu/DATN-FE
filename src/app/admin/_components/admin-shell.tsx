"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { type ReactNode, useEffect } from "react";

import { Logo } from "@/components/logo";
import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { useLogout, useRequiredMe } from "@/features/account/hooks";

import { allowedGroups } from "./admin-links";
import { rememberList } from "./back-to-list";

/** Khung trang quản trị. Chặn khách hàng, và chặn nhân viên chưa bật xác thực 2 bước vì backend cũng từ chối họ. */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { me, error } = useRequiredMe();
  const logout = useLogout();
  const search = useSearchParams().toString();
  useEffect(() => rememberList(pathname, search && `?${search}`), [pathname, search]);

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

  return (
    <div className="min-h-dvh">
      <header className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-1 bg-primary px-3 py-2 text-white md:px-5 print:hidden">
        <Link href="/admin" aria-label="Quản trị Bốn Vạch">
          <Logo tagline={false} />
        </Link>
        <span className="rounded-sm bg-primary-dark px-2 py-0.5 text-xs">Quản trị</span>
        <span className="ml-auto flex items-center gap-4 text-[13px]">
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
        <main className="wrap py-6">{blocked ?? <div className="h-72 animate-pulse rounded-lg bg-card" />}</main>
      ) : (
        <div className="md:grid md:grid-cols-[190px_minmax(0,1fr)] print:block">
          <nav aria-label="Quản trị" className="no-scrollbar flex overflow-x-auto border-b bg-card md:min-h-[calc(100dvh-56px)] md:flex-col md:border-r md:border-b-0 md:py-2 print:hidden">
            {allowedGroups(me.permissions).map(({ title, links }) => (
              <div key={title} className="flex md:mb-2 md:flex-col">
                <span className="px-5 pt-2 pb-1 text-xs font-medium text-muted-foreground max-md:hidden">{title}</span>
                {links.map(({ href, label }) => {
                  // Mọi trang đều nằm dưới /admin, nên Tổng quan phải trùng hẳn
                  const isCurrent = pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={cn("shrink-0 px-3.5 py-2.5 whitespace-nowrap hover:text-primary md:px-5 md:py-2", isCurrent && "bg-primary-soft font-bold text-primary")}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
          <main className="min-w-0 p-3 md:p-5 print:p-0">{children}</main>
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
