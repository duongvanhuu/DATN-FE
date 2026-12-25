"use client";

import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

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
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation<unknown, ApiError>({
    mutationFn: () => unwrap(api.POST("/auth/logout")),
    onSuccess: () => {
      // Máy dùng chung: không để giỏ hàng, hồ sơ của người trước còn trong bộ nhớ
      queryClient.clear();
      router.push("/");
      router.refresh();
    },
  });
}
