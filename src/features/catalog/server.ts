import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { api, unwrap } from "@/lib/api-client";
import type { CategoryDetail, CategoryNode, Facet, operations, PageMeta, ProductCard, ProductDetail, SitemapEntry, VariantOffer } from "@/lib/api-types";
import { nullIfNotFound } from "@/lib/not-found";

import { PRICE_RANGES } from "./filter-params";

export type ProductQuery = NonNullable<operations["listProducts"]["parameters"]["query"]>;

export async function getCategories(): Promise<CategoryNode[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return (await unwrap(api.GET("/categories"))).data;
}

/** null khi không có danh mục này, hoặc danh mục đang ẩn. */
export async function getCategory(slug: string): Promise<CategoryDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return nullIfNotFound(async () => (await unwrap(api.GET("/categories/{slug}", { params: { path: { slug } } }))).data);
}

export async function listProducts(query: ProductQuery): Promise<{ data: ProductCard[]; meta: PageMeta }> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  return unwrap(api.GET("/products", { params: { query } }));
}

export async function getFacets(query: ProductQuery): Promise<Facet[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  return (await unwrap(api.GET("/products/facets", { params: { query } }))).data;
}

/** `prices` cùng thứ tự với PRICE_RANGES. */
export type FilterCounts = { prices: number[]; discounted: number };

/** Số món ở từng mức giá và số món đang giảm, theo các mục khác đang lọc, để khách không bấm vào mục không có hàng. */
export async function getFilterCounts(query: ProductQuery): Promise<FilterCounts> {
  const { minPrice, maxPrice, ...others } = query;
  const count = async (q: ProductQuery) => (await listProducts({ ...q, sort: undefined, page: undefined, size: 1 })).meta.totalItems;
  const [discounted, ...prices] = await Promise.all([
    count({ ...query, discounted: true }),
    ...PRICE_RANGES.map((range) => count({ ...others, ...(range.minPrice !== null && { minPrice: range.minPrice }), ...(range.maxPrice !== null && { maxPrice: range.maxPrice }) })),
  ]);
  return { prices, discounted };
}

export async function getProduct(slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  return nullIfNotFound(async () => (await unwrap(api.GET("/products/{slug}", { params: { path: { slug } } }))).data);
}

/** Hàng thay thế hoặc phụ kiện còn đang bán. */
export async function getRelated(slug: string, type: "ALTERNATIVE" | "ACCESSORY"): Promise<ProductCard[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  return (await unwrap(api.GET("/products/{slug}/related", { params: { path: { slug }, query: { type } } }))).data;
}

/** Trên đường dẫn chỉ có slug của nhãn. Tên thật nằm ở chi tiết của một món mang nhãn đó, không món nào thì trả lại slug. */
export async function getTagName(tag: string): Promise<string> {
  const { data } = await listProducts({ tag, size: 1 });
  const product = data[0] && (await getProduct(data[0].slug));
  return product?.tags.find(({ slug }) => slug === tag)?.name ?? tag;
}

/** Giá và tồn để có sẵn trong HTML. Trình duyệt hỏi lại bằng useOffers để ra số mới nhất. */
export async function getOffers(variantIds: number[]): Promise<VariantOffer[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  return (await unwrap(api.GET("/variants/offers", { params: { query: { ids: variantIds.join(",") } } }))).data;
}

export async function getSitemapProducts(): Promise<SitemapEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return (await unwrap(api.GET("/sitemap/products"))).data;
}
