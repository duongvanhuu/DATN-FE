import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { POLICIES } from "@/features/content/policies";
import { getPolicy, movedOrNotFound } from "@/features/content/server";
import { formatDate } from "@/lib/format";

type Props = PageProps<"/chinh-sach/[slug]">;

/** null khi địa chỉ sai, hoặc cửa hàng chưa đăng chính sách này. */
async function findPolicy(slug: string) {
  const type = POLICIES.find((p) => p.slug === slug)?.type;
  return type ? getPolicy(type) : null;
}

/** Mô tả cho Google lấy từ chính nội dung chính sách: bỏ thẻ HTML, cắt ở ranh giới từ. Không có thì trang nào cũng mang mô tả của trang chủ. */
function summaryOf(html: string, max = 155) {
  // Tiêu đề mục nối với đoạn dưới bằng dấu hai chấm, không thì thành "Khi nhận hàng Bạn được mở hộp"
  const text = html.replace(/<\/h[1-6]>/g, ": ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max))}…`;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = `/chinh-sach/${slug}`;
  const policy = (await findPolicy(slug)) ?? (await movedOrNotFound(path, searchParams));
  return { title: policy.title, description: summaryOf(policy.contentHtml), alternates: { canonical: path } };
}

export default function PolicyPage({ params, searchParams }: Props) {
  return (
    <Suspense>
      <PolicyContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function PolicyContent({ params, searchParams }: Props) {
  const { slug } = await params;
  const policy = (await findPolicy(slug)) ?? (await movedOrNotFound(`/chinh-sach/${slug}`, searchParams));
  return (
    <>
      <Breadcrumbs steps={[{ name: policy.title }]} />
      <div className="wrap flex flex-col gap-3 md:flex-row md:items-start">
        <nav aria-label="Các chính sách" className="shrink-0 rounded-lg bg-card py-1.5 md:w-[222px]">
          {POLICIES.map((p) => (
            <Link key={p.slug} href={`/chinh-sach/${p.slug}`} aria-current={p.slug === slug ? "page" : undefined} className="block px-4 py-2 text-[13px] hover:text-primary aria-[current=page]:bg-primary-soft aria-[current=page]:font-medium aria-[current=page]:text-primary-dark">
              {p.label}
            </Link>
          ))}
        </nav>
        <article className="min-w-0 flex-1 rounded-lg bg-card px-5 pt-4 pb-6">
          <h1 className="text-xl font-bold">{policy.title}</h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">Áp dụng từ {formatDate(policy.effectiveFrom)}</p>
          {/* Backend đã lọc thẻ lạ trước khi lưu (HtmlCleaner) */}
          <div className="rich-text mt-3 max-w-[70ch]" dangerouslySetInnerHTML={{ __html: policy.contentHtml }} />
        </article>
      </div>
    </>
  );
}
