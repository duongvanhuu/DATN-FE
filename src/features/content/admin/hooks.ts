"use client";

import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { AuditLog, CursorMeta, paths, Policy, PolicyInput } from "@/lib/api-types";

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
