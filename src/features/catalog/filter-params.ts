import {
  createLoader,
  createSerializer,
  type inferParserType,
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  parseAsNativeArrayOf,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

import type { ProductQuery } from "./server";

export const SORTS = ["relevance", "bestselling", "newest", "price", "-price"] as const;

/** Bộ lọc nằm trên URL. Tên tham số trùng tên tham số của GET /products. */
export const filterParams = {
  brand: parseAsArrayOf(parseAsString).withDefault([]),
  minPrice: parseAsInteger,
  maxPrice: parseAsInteger,
  inStock: parseAsBoolean.withDefault(false),
  spec: parseAsNativeArrayOf(parseAsString).withDefault([]),
  sort: parseAsStringLiteral(SORTS),
  page: parseAsInteger.withDefault(1),
};

export type Filter = inferParserType<typeof filterParams>;

export const loadFilter = createLoader(filterParams);

/** Ghép tham số thành link: linkTo("/danh-muc/led", { page: 2 }) */
export const linkTo = createSerializer(filterParams);

/** Bỏ mọi mục lọc, giữ cách sắp xếp. */
export const NO_FILTER = { brand: null, minPrice: null, maxPrice: null, inStock: null, spec: null, page: null };

export const PAGE_SIZE = 20;

/** Danh sách đang xem lấy từ đâu: một danh mục, một từ khoá, một nhãn. Bỏ hết bộ lọc thì phần này vẫn giữ. */
export type Scope = { category?: string; q?: string; tag?: string };

/** Đổi bộ lọc trên URL thành tham số gọi API, bỏ những mục khách không chọn. */
export function toProductQuery(filter: Filter, scope: Scope): ProductQuery {
  return {
    ...scope,
    ...(filter.brand.length > 0 && { brand: filter.brand.join(",") }),
    ...(filter.minPrice !== null && { minPrice: filter.minPrice }),
    ...(filter.maxPrice !== null && { maxPrice: filter.maxPrice }),
    ...(filter.inStock && { inStock: true }),
    ...(filter.spec.length > 0 && { spec: filter.spec }),
    // Khách chưa chọn thì hàng bán chạy lên trước; tìm theo từ khoá thì hàng khớp nhất lên trước
    sort: filter.sort ?? (scope.q ? "relevance" : "bestselling"),
    page: Math.max(1, filter.page),
    size: PAGE_SIZE,
  };
}

/** Trang đã lọc hoặc đổi cách sắp xếp thì Google không cần lập chỉ mục. */
export const isRefined = (filter: Filter) =>
  filter.sort !== null || filter.inStock || filter.brand.length > 0 || filter.spec.length > 0 || filter.minPrice !== null || filter.maxPrice !== null;
