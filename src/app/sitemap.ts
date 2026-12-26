import type { MetadataRoute } from "next";

import { getCategories, getSitemapProducts } from "@/features/catalog/server";
import { POLICIES } from "@/features/content/policies";
import { SITE_URL } from "@/lib/site-url";

/** Các trang muốn Google biết. `lastModified` chỉ ghi khi có ngày sửa thật, ghi bừa thì Google bỏ qua cả cột. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getSitemapProducts()]);
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/tra-cuu-don` },
    { url: `${SITE_URL}/ho-tro` },
    ...categories.flatMap((parent) => [parent, ...parent.children]).map(({ slug }) => ({ url: `${SITE_URL}/danh-muc/${slug}` })),
    ...products.map(({ slug, updatedAt }) => ({ url: `${SITE_URL}/san-pham/${slug}`, lastModified: updatedAt })),
    ...POLICIES.map(({ slug }) => ({ url: `${SITE_URL}/chinh-sach/${slug}` })),
  ];
}
