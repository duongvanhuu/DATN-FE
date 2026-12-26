"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { PageMeta, Redirect, RedirectInput } from "@/lib/api-types";

const redirectsKey = ["admin", "redirects"];

export const useRedirects = (page: number) =>
  useQuery<{ data: Redirect[]; meta: PageMeta }, ApiError>({
    queryKey: [...redirectsKey, page],
    queryFn: () => unwrap(api.GET("/admin/redirects", { params: { query: { page, size: 30 } } })),
    placeholderData: keepPreviousData,
  });

export function useAddRedirect() {
  const queryClient = useQueryClient();
  return async (body: RedirectInput): Promise<Redirect> => {
    const { data } = await unwrap(api.POST("/admin/redirects", { body }));
    await queryClient.invalidateQueries({ queryKey: redirectsKey });
    return data;
  };
}

export function useRemoveRedirect() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, string>({
    mutationFn: (path) => unwrap(api.DELETE("/admin/redirects", { params: { query: { path } } })),
    onSuccess: () => void toast.success("Đã bỏ chuyển hướng"),
    onError: (error) => void toast.error(error.message),
    onSettled: () => queryClient.invalidateQueries({ queryKey: redirectsKey }),
  });
}
