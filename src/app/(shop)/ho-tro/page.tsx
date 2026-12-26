import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHead } from "@/components/section-head";
import { TicketForm } from "@/features/content/components/ticket-form";
import { getStore } from "@/features/content/server";

export const metadata: Metadata = {
  title: "Hỏi đáp, khiếu nại",
  description: "Gửi câu hỏi về linh kiện, đơn hàng hoặc khiếu nại cho Bốn Vạch, không cần đăng nhập. Cửa hàng trả lời qua email.",
  alternates: { canonical: "/ho-tro" },
};

type Props = PageProps<"/ho-tro">;

export default async function SupportPage({ searchParams }: Props) {
  const store = await getStore();
  return (
    <>
      <Breadcrumbs steps={[{ name: "Hỏi đáp, khiếu nại" }]} />
      <div className="wrap pb-4">
        <h1 className="mb-1 text-xl font-bold">Hỏi đáp, khiếu nại</h1>
        <p className="mb-3 text-muted-foreground">Không cần đăng nhập. Cửa hàng trả lời qua email.</p>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <Suspense fallback={<div className="h-[60dvh] animate-pulse rounded-lg bg-card" />}>
            <VisitorForm searchParams={searchParams} />
          </Suspense>
          <aside className="rounded-lg bg-card p-4 md:p-5">
            <SectionHead title="Cần gấp thì gọi" />
            <a href={`tel:${store.hotline}`} className="mt-2 block text-xl font-bold text-primary">
              {store.hotline}
            </a>
            <SectionHead title="Có thể xem ngay" className="mt-4" />
            <ul className="mt-1">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-link hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </>
  );
}

const LINKS = [
  { href: "/tra-cuu-don", label: "Đơn của tôi tới đâu rồi" },
  { href: "/chinh-sach/giao-hang", label: "Phí giao hàng, bao lâu thì nhận được" },
  { href: "/chinh-sach/doi-tra", label: "Đổi trả thế nào" },
];

/** Nút hỏi ở trang đơn mở trang này kèm `?don=` để khỏi gõ lại mã đơn. */
async function VisitorForm({ searchParams }: Pick<Props, "searchParams">) {
  const [jar, { don }] = await Promise.all([cookies(), searchParams]);
  const orderCode = typeof don === "string" ? don : "";
  return <TicketForm key={orderCode} signedIn={jar.has("access_token")} orderCode={orderCode} />;
}
