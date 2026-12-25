"use client";

import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Me } from "@/lib/api-types";

export const meQuery = queryOptions<Me, ApiError>({
  queryKey: ["me"],
  queryFn: async () => (await unwrap(api.GET("/me"))).data,
  staleTime: 5 * 60_000,
  retry: false,
});

export const useMe = (enabled = true) => useQuery({ ...meQuery, enabled });

export function useLogout() {
  return useMutation<unknown, ApiError>({
    mutationFn: () => unwrap(api.POST("/auth/logout")),
    // Tải lại cả trang: máy dùng chung thì giỏ hàng, hồ sơ của người trước phải ra khỏi bộ nhớ.
    // Đang ở trang cần đăng nhập thì server tự đưa về trang đăng nhập.
    onSuccess: () => window.location.reload(),
  });
}
