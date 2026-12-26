"use client";

import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { meQuery, useMe } from "@/features/account/hooks";
import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CursorMeta, Notification, NotificationReadRequest } from "@/lib/api-types";

/* Thông báo của khách có tài khoản */

const notificationsKey = ["notifications"];

export const useNotifications = () =>
  useInfiniteQuery<{ data: Notification[]; meta: CursorMeta }, ApiError, Notification[], readonly unknown[], string | undefined>({
    queryKey: notificationsKey,
    queryFn: ({ pageParam }) => unwrap(api.GET("/me/notifications", { params: { query: { cursor: pageParam, limit: 20 } } })),
    initialPageParam: undefined,
    getNextPageParam: (last) => last.meta.nextCursor ?? undefined,
    select: ({ pages }) => pages.flatMap((page) => page.data),
    staleTime: 0,
  });

/** @param enabled biết chắc đã đăng nhập thì mới hỏi, khách vãng lai không có thông báo */
export const useUnreadCount = (enabled = true) => useMe(enabled).data?.unreadNotifications ?? 0;

/** Không báo lỗi: hỏng thì thông báo vẫn còn đậm, lần sau bấm lại. */
export function useMarkRead() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, NotificationReadRequest>({
    mutationFn: (body) => unwrap(api.POST("/me/notifications/read", { body })),
    onSuccess: () => Promise.all([queryClient.invalidateQueries({ queryKey: notificationsKey }), queryClient.invalidateQueries({ queryKey: meQuery.queryKey })]),
  });
}
