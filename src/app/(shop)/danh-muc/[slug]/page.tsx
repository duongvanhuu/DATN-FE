import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { CategorySkeleton, type KnownCategories } from "@/features/catalog/components/category-skeleton";
import { ListingSkeleton, ProductListing } from "@/features/catalog/components/product-listing";
import { isRefined, linkTo, loadFilter } from "@/features/catalog/filter-params";
import { getCategories, getCategory } from "@/features/catalog/server";
import { movedOrNotFound } from "@/features/content/server";
import type { CategoryNode } from "@/lib/api-types";

type Props = PageProps<"/danh-muc/[slug]">;

const withChildren = (tree: CategoryNode[]): CategoryNode[] => tree.flatMap((category) => [category, ...withChildren(category.children)]);

/** Dựng sẵn phần đầu của mọi danh mục, để mở thẳng link là thấy ngay tên nhóm. */
export async function generateStaticParams() {
  const slugs = withChildren(await getCategories()).map(({ slug }) => ({ slug }));
  // Next không cho trả về mảng rỗng. Cửa hàng mới chưa có danh mục thì dựng tạm một trang 404 để vẫn build được
  return slugs.length > 0 ? slugs : [{ slug: "chua-co-danh-muc" }];
}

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

export default async function CategoryPage({ params, searchParams }: Props) {
  const known = await getKnownCategories();
  return (
    <Suspense
      fallback={
        <>
          <CategorySkeleton known={known} />
          <ListingSkeleton />
        </>
      }
    >
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

/** Cây danh mục không có mô tả nên phải hỏi từng danh mục. Các câu trả lời đều đã có trong cache từ lúc dựng sẵn trang. */
async function getKnownCategories(): Promise<KnownCategories> {
  const all = await Promise.all(withChildren(await getCategories()).map(({ slug }) => getCategory(slug)));
  return Object.fromEntries(all.flatMap((c) => (c ? [[c.slug, { name: c.name, description: c.description, hasChildren: c.children.length > 0 }]] : [])));
}

async function CategoryContent({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = (await getCategory(slug)) ?? (await movedOrNotFound(`/danh-muc/${slug}`, searchParams));
  const parents = category.breadcrumbs.filter((crumb) => crumb.slug !== slug);
  return (
    <>
      <Breadcrumbs steps={[...parents.map((c) => ({ name: c.name, href: `/danh-muc/${c.slug}` })), { name: category.name }]} />
      <div className="wrap">
        <div className="rounded-lg bg-card px-4 pt-3 pb-4">
          <h1 className="text-xl font-bold">{category.name}</h1>
          {category.description && <p className="mt-0.5 text-[13px] text-muted-foreground">{category.description}</p>}
          {category.children.length > 0 && <SubCategories slug={slug} />}
        </div>
      </div>
      <Suspense fallback={<ListingSkeleton />}>
        <CategoryProducts slug={slug} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

/** Tách riêng vì chỉ phần này phụ thuộc bộ lọc trên URL, phần đầu trang không phải chờ theo. */
async function CategoryProducts({ slug, searchParams }: { slug: string } & Pick<Props, "searchParams">) {
  return <ProductListing path={`/danh-muc/${slug}`} scope={{ category: slug }} filter={await loadFilter(searchParams)} />;
}

/** Ô danh mục con có ảnh. Ảnh chỉ có trong cây danh mục nên phải tìm lại nhánh ở đó. */
async function SubCategories({ slug }: { slug: string }) {
  const children = withChildren(await getCategories()).find((c) => c.slug === slug)?.children ?? [];
  return (
    <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto lg:flex-wrap">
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
