import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Logo } from "@/components/logo";
import { getStore } from "@/features/content/server";

// Trang đăng nhập không có gì để tìm trên Google
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const { hotline } = await getStore();
  return (
    <div className="flex min-h-dvh flex-col bg-card">
      <header className="border-b">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link href="/" className="text-primary" aria-label="Bốn Vạch, về trang chủ">
            <Logo />
          </Link>
          {hotline && (
            <a href={`tel:${hotline}`} className="text-muted-foreground">
              Cần giúp? <b className="font-medium text-link">{hotline}</b>
            </a>
          )}
        </div>
      </header>
      <main id="noi-dung" className="brand-headings relative flex-1 md:bg-primary-dark">
        <Image src="/banner/han-mach.webp" alt="" fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover opacity-45 md:block" loading="eager" />
        <div className="wrap relative flex min-h-full items-start justify-center px-0 md:px-4 md:py-12 lg:justify-end">
          <div className="min-h-[70dvh] w-full bg-card px-4 py-6 md:min-h-0 md:w-[420px] md:rounded-lg md:p-7 md:shadow-pop">{children}</div>
        </div>
      </main>
    </div>
  );
}
