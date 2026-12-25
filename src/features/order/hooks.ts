"use client";

import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Cart, CartItemInput } from "@/lib/api-types";

export const cartQuery = queryOptions<Cart, ApiError>({
  queryKey: ["cart"],
  queryFn: async () => (await unwrap(api.GET("/cart"))).data,
});

export const useCart = (enabled = true) => useQuery({ ...cartQuery, enabled, retry: false });

/** Mọi API sửa giỏ đều trả lại cả giỏ, nên ghi thẳng vào cache, không phải tải lại. */
export function useAddCartItem() {
  const queryClient = useQueryClient();
  return useMutation<Cart, ApiError, CartItemInput>({
    mutationFn: async (body) => (await unwrap(api.POST("/cart/items", { body }))).data,
    onSuccess: (cart) => queryClient.setQueryData(cartQuery.queryKey, cart),
  });
}
