"use client";

import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { ProductCard, ProductDetail, Suggestion, VariantOffer } from "@/lib/api-types";
import { useSharedQuery } from "@/lib/use-shared-query";

const suggestionsQuery = (keyword: string) =>
  queryOptions<Suggestion, ApiError>({
    queryKey: ["suggestions", keyword],
    queryFn: async ({ signal }) => (await unwrap(api.GET("/search/suggestions", { params: { query: { q: keyword } }, signal }))).data,
    enabled: keyword.length >= 2,
    staleTime: 60_000,
  });

/** Gợi ý khi gõ. Giữ kết quả cũ trong lúc tải kết quả mới để bảng gợi ý không chớp. */
export function useSuggestions(keyword: string) {
  return useQuery<Suggestion, ApiError>({ ...suggestionsQuery(keyword), placeholderData: keepPreviousData });
}

/**
 * Gợi ý cho một từ khoá đứng yên, như ở trang tìm không ra hàng. Ô tìm ở đầu trang đã hỏi cùng từ khoá đó và có kết quả
 * trước khi phần nội dung được ghép vào HTML của server, nên phải đọc qua `useSharedQuery` để lần vẽ đầu giống server.
 */
export const useSuggestionFor = (keyword: string) => useSharedQuery(suggestionsQuery(keyword));

/** Ba món bán chạy của một nhóm, chỉ tải khi khách mở nhóm đó trong menu. */
export function useBestSellers(category: string) {
  return useQuery<ProductCard[], ApiError>({
    queryKey: ["best-sellers", category],
    queryFn: async () => (await unwrap(api.GET("/products", { params: { query: { category, sort: "bestselling", size: 3 } } }))).data,
    staleTime: 5 * 60_000,
  });
}

/** Trang sản phẩm lấy ở server. Ở đây dành cho chỗ khách phải chọn loại mà không rời trang, như danh sách linh kiện. */
export const useProduct = (slug: string) =>
  useQuery<ProductDetail, ApiError>({
    queryKey: ["product", slug],
    queryFn: async () => (await unwrap(api.GET("/products/{slug}", { params: { path: { slug } } }))).data,
  });

/**
 * Giá và số còn lại lúc này. Trang được lưu sẵn một phút nên hai số đó phải hỏi lại khi khách mở.
 * `initial` là số server đã đưa vào HTML, để trang không trống trong lúc chờ.
 */
export function useOffers(variantIds: number[], initial?: VariantOffer[]) {
  const ids = variantIds.join(",");
  return useQuery<VariantOffer[], ApiError>({
    queryKey: ["offers", ids],
    queryFn: async () => (await unwrap(api.GET("/variants/offers", { params: { query: { ids } } }))).data,
    enabled: variantIds.length > 0,
    placeholderData: initial,
  });
}
