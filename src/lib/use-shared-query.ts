"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";

import type { ApiError } from "./api-client";

const never = () => () => {};

/** Lúc React ghép vào HTML server đã dựng thì là false, ngay sau đó là true. Chuyển trang trong web thì true luôn. */
const useHydrated = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

/**
 * Cho dữ liệu nhiều chỗ trên cùng một trang cùng đọc: hồ sơ, giỏ hàng.
 *
 * Mỗi khối `<Suspense>` được ghép vào HTML ở một thời điểm. Đầu trang tải xong hồ sơ rồi mới tới lượt nội dung,
 * thì nội dung vẽ ra đã có hồ sơ, còn HTML của server thì chưa: React báo không khớp và dựng lại cả trang.
 * Nên lần vẽ đầu tiên phải coi như chưa có gì, đúng như server.
 */
export function useSharedQuery<T, K extends readonly unknown[]>(options: UseQueryOptions<T, ApiError, T, K>) {
  const { data, error, isLoading, refetch } = useQuery(options);
  const isHydrated = useHydrated();
  return isHydrated ? { data, error, isLoading, refetch } : { data: undefined, error: null, isLoading: options.enabled !== false, refetch };
}
