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
  /** Nhóm hàng chọn ở trang tìm kiếm. Trang danh mục đã có danh mục trên đường dẫn nên bỏ qua mục này. */
  category: parseAsString,
  brand: parseAsArrayOf(parseAsString).withDefault([]),
  minPrice: parseAsInteger,
  maxPrice: parseAsInteger,
  inStock: parseAsBoolean.withDefault(false),
  discounted: parseAsBoolean.withDefault(false),
  spec: parseAsNativeArrayOf(parseAsString).withDefault([]),
  sort: parseAsStringLiteral(SORTS),
  page: parseAsInteger.withDefault(1),
};

export type Filter = inferParserType<typeof filterParams>;

export const loadFilter = createLoader(filterParams);

/** Ghép tham số thành link: linkTo("/danh-muc/led", { page: 2 }) */
export const linkTo = createSerializer(filterParams);

/** Bỏ mọi mục lọc, giữ cách sắp xếp. */
export const NO_FILTER = { category: null, brand: null, minPrice: null, maxPrice: null, inStock: null, discounted: null, spec: null, page: null };

export const PAGE_SIZE = 20;

/** Danh sách đang xem lấy từ đâu: một danh mục, một từ khoá, một nhãn. Bỏ hết bộ lọc thì phần này vẫn giữ. */
export type Scope = { category?: string; q?: string; tag?: string };

/** Đổi bộ lọc trên URL thành tham số gọi API, bỏ những mục khách không chọn. */
export function toProductQuery(filter: Filter, scope: Scope): ProductQuery {
  return {
    ...(filter.category !== null && { category: filter.category }),
    ...scope,
    ...(filter.brand.length > 0 && { brand: filter.brand.join(",") }),
    ...(filter.minPrice !== null && { minPrice: filter.minPrice }),
    ...(filter.maxPrice !== null && { maxPrice: filter.maxPrice }),
    ...(filter.inStock && { inStock: true }),
    ...(filter.discounted && { discounted: true }),
    ...(filter.spec.length > 0 && { spec: filter.spec }),
    // Khách chưa chọn thì hàng bán chạy lên trước; tìm theo từ khoá thì hàng khớp nhất lên trước
    sort: filter.sort ?? (scope.q ? "relevance" : "bestselling"),
    page: Math.max(1, filter.page),
    size: PAGE_SIZE,
  };
}

export type PriceRange = { minPrice: number | null; maxPrice: number | null };

/** Bốn mức giá để bấm nhanh. Khách cần khoảng khác thì tự nhập. */
export const PRICE_RANGES: (PriceRange & { label: string })[] = [
  { label: "Dưới 20.000đ", minPrice: null, maxPrice: 20_000 },
  { label: "20.000 - 80.000đ", minPrice: 20_000, maxPrice: 80_000 },
  { label: "80.000 - 200.000đ", minPrice: 80_000, maxPrice: 200_000 },
  { label: "Trên 200.000đ", minPrice: 200_000, maxPrice: null },
];

/** Chữ khách gõ ở hai ô "Từ", "Đến" thành khoảng giá. Nhận cả "50.000đ" và "50k", gõ ngược hai đầu thì đổi lại. */
export function toPriceRange(from: string, to: string): PriceRange {
  const amount = (text: string) => {
    const digits = text.replace(/\D/g, "");
    return digits === "" ? null : Number(digits) * (/k\s*$/i.test(text) ? 1000 : 1);
  };
  const [min, max] = [amount(from), amount(to)];
  return min !== null && max !== null && min > max ? { minPrice: max, maxPrice: min } : { minPrice: min, maxPrice: max };
}

/** Trang đã lọc hoặc đổi cách sắp xếp thì Google không cần lập chỉ mục. */
export const isRefined = (filter: Filter) =>
  filter.sort !== null ||
  filter.category !== null ||
  filter.inStock ||
  filter.discounted ||
  filter.brand.length > 0 ||
  filter.spec.length > 0 ||
  filter.minPrice !== null ||
  filter.maxPrice !== null;
