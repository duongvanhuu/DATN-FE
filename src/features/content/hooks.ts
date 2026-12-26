"use client";

import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { meQuery, useMe } from "@/features/account/hooks";
import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CreateTicketRequest, CursorMeta, MessageInput, Notification, NotificationReadRequest, PageMeta, Ticket, TicketSummary } from "@/lib/api-types";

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

/** Cho trang thông báo: mở trang là đếm lại, không thì số này là của vài phút trước, lệch với danh sách vừa tải. */
export const useFreshUnreadCount = () => useQuery({ ...meQuery, refetchOnMount: "always" }).data?.unreadNotifications ?? 0;

/** Không báo lỗi: hỏng thì thông báo vẫn còn đậm, lần sau bấm lại. */
export function useMarkRead() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, NotificationReadRequest>({
    mutationFn: (body) => unwrap(api.POST("/me/notifications/read", { body })),
    onSuccess: () => Promise.all([queryClient.invalidateQueries({ queryKey: notificationsKey }), queryClient.invalidateQueries({ queryKey: meQuery.queryKey })]),
  });
}

/* Hỏi đáp, khiếu nại của khách có tài khoản. Khách vãng lai chỉ gửi được, câu trả lời đi qua email. */

export const createTicket = async (body: CreateTicketRequest): Promise<TicketSummary> => (await unwrap(api.POST("/support-tickets", { body }))).data;

export const useMyTickets = (page: number) =>
  useQuery<{ data: TicketSummary[]; meta: PageMeta }, ApiError>({
    queryKey: ["my-tickets", page],
    queryFn: () => unwrap(api.GET("/me/support-tickets", { params: { query: { page, size: 10 } } })),
    placeholderData: keepPreviousData,
    staleTime: 0,
  });

export const myTicketKey = (code: string) => ["my-ticket", code];

export const useMyTicket = (code: string) =>
  useQuery<Ticket, ApiError>({
    queryKey: myTicketKey(code),
    queryFn: async () => (await unwrap(api.GET("/me/support-tickets/{code}", { params: { path: { code } } }))).data,
    staleTime: 0,
  });

export const sendMyMessage = (code: string, body: MessageInput) => unwrap(api.POST("/me/support-tickets/{code}/messages", { params: { path: { code } }, body }));
