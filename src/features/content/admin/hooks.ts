"use client";

import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { AdminTicket, AdminTicketRow, AuditLog, CursorMeta, MessageInput, PageMeta, paths, Policy, PolicyInput, TicketPatch } from "@/lib/api-types";

/** Tên cấu hình → giá trị, đều là chữ. Để trống là null. */
export type Settings = Record<string, string | null>;

export const settingsKey = ["admin", "settings"];

export const useSettings = () =>
  useQuery<Settings, ApiError>({
    queryKey: settingsKey,
    queryFn: async () => (await unwrap(api.GET("/admin/settings"))).data,
  });

/** Chỉ gửi những ô đã đổi, để không đè lên thứ người khác vừa sửa. */
export const saveSettings = async (body: Settings): Promise<Settings> => (await unwrap(api.PATCH("/admin/settings", { body }))).data;

export const policiesKey = ["admin", "policies"];

/** Mọi phiên bản của mọi loại, mới nhất trước trong từng loại. */
export const usePolicies = () =>
  useQuery<Policy[], ApiError>({
    queryKey: policiesKey,
    queryFn: async () => (await unwrap(api.GET("/admin/policies"))).data,
  });

export const publishPolicy = async (body: PolicyInput): Promise<Policy> => (await unwrap(api.POST("/admin/policies", { body }))).data;

/* Nhật ký */

export type AuditLogFilter = Omit<NonNullable<paths["/admin/audit-logs"]["get"]["parameters"]["query"]>, "cursor" | "limit">;

export const useAuditLogs = (filter: AuditLogFilter) =>
  useInfiniteQuery<{ data: AuditLog[]; meta: CursorMeta }, ApiError, AuditLog[], readonly unknown[], string | undefined>({
    queryKey: ["admin", "audit-logs", filter],
    queryFn: ({ pageParam }) => unwrap(api.GET("/admin/audit-logs", { params: { query: { ...filter, cursor: pageParam, limit: 30 } } })),
    initialPageParam: undefined,
    getNextPageParam: (last) => last.meta.nextCursor ?? undefined,
    select: ({ pages }) => pages.flatMap((page) => page.data),
    placeholderData: keepPreviousData,
  });

/* Hỏi đáp, khiếu nại */

type TicketQuery = NonNullable<paths["/admin/support-tickets"]["get"]["parameters"]["query"]>;

export const useAdminTickets = (query: TicketQuery) =>
  useQuery<{ data: AdminTicketRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "tickets", query],
    queryFn: () => unwrap(api.GET("/admin/support-tickets", { params: { query } })),
    placeholderData: keepPreviousData,
    refetchInterval: 60_000, // Trang mở cả ngày, câu hỏi mới phải tự hiện ra
  });

/** Chỉ hỏi có bao nhiêu yêu cầu. */
export const useTicketCount = (query: TicketQuery) => useAdminTickets({ ...query, size: 1 }).data?.meta.totalItems;

export const useAdminTicket = (code: string) =>
  useQuery<AdminTicket, ApiError>({
    queryKey: ["admin", "ticket", code],
    queryFn: async () => (await unwrap(api.GET("/admin/support-tickets/{code}", { params: { path: { code } } }))).data,
    refetchInterval: 60_000,
  });

export const replyTicket = (code: string, body: MessageInput) => unwrap(api.POST("/admin/support-tickets/{code}/messages", { params: { path: { code } }, body }));

/** Giao người, đóng, mở lại. Lỗi cũng tải lại: thường là khách vừa nhắn thêm mà trang chưa thấy. */
export function useUpdateTicket(code: string) {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, { patch: TicketPatch; done: string }>({
    mutationFn: ({ patch }) => unwrap(api.PATCH("/admin/support-tickets/{code}", { params: { path: { code } }, body: patch })),
    onSuccess: (_, { done }) => void toast.success(done),
    onError: (error) => void toast.error(error.message),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
  });
}
