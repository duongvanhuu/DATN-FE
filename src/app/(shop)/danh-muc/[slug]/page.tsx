import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingSkeleton, ProductListing } from "@/features/catalog/components/product-listing";
import { isRefined, linkTo, loadFilter } from "@/features/catalog/filter-params";
import { getCategories, getCategory } from "@/features/catalog/server";
import { movedOrNotFound } from "@/features/content/server";

type Props = PageProps<"/danh-muc/[slug]">;

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, filter] = await Promise.all([params, loadFilter(searchParams)]);
  const path = `/danh-muc/${slug}`;
  const category = (await getCategory(slug)) ?? (await movedOrNotFound(path, searchParams));
  return {
    title: filter.page > 1 ? `${category.name} - Trang ${filter.page}` : `${category.name}: giá lẻ và giá sỉ`,
    description: category.description ?? `Mua ${category.name} tại Bốn Vạch: có thông số, tồn kho và giá theo số lượng.`,
    alternates: { canonical: linkTo(path, { page: filter.page }) },
    ...(isRefined(filter) && { robots: { index: false, follow: true } }),
  };
}

export default function CategoryPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryContent({ params, searchParams }: Props) {
  const [{ slug }, filter] = await Promise.all([params, loadFilter(searchParams)]);
  const category = (await getCategory(slug)) ?? (await movedOrNotFound(`/danh-muc/${slug}`, searchParams));
  const parents = category.breadcrumbs.filter((crumb) => crumb.slug !== slug);
  return (
    <>
      <Breadcrumbs steps={[...parents.map((c) => ({ name: c.name, href: `/danh-muc/${c.slug}` })), { name: category.name }]} />
      <div className="wrap">
        <div className="rounded-lg bg-card px-3.5 pt-3 pb-3.5">
          <h1 className="text-xl font-bold">{category.name}</h1>
          {category.description && <p className="mt-0.5 text-[13px] text-muted-foreground">{category.description}</p>}
          {category.children.length > 0 && <SubCategories slug={slug} />}
        </div>
      </div>
      <Suspense fallback={<ListingSkeleton />}>
        <ProductListing path={`/danh-muc/${slug}`} scope={{ category: slug }} filter={filter} />
      </Suspense>
    </>
  );
}

/** Ô danh mục con có ảnh. Ảnh chỉ có trong cây danh mục nên phải tìm lại nhánh ở đó. */
async function SubCategories({ slug }: { slug: string }) {
  const all = (await getCategories()).flatMap((c) => [c, ...c.children]);
  const children = all.find((c) => c.slug === slug)?.children ?? [];
  return (
    <ul className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto lg:flex-wrap">
      {children.map((child) => (
        <li key={child.id} className="shrink-0 lg:min-w-[150px] lg:flex-1">
          <Link href={`/danh-muc/${child.slug}`} className="flex h-[52px] items-center gap-2 rounded-lg border px-2 text-[13px] leading-tight hover:border-primary hover:text-primary">
            {child.imageUrl && <Image src={child.imageUrl} alt="" width={42} height={42} className="size-[42px] object-contain" />}
            {child.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
