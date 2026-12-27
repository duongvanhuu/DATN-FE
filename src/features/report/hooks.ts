"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CouponReport, CustomerReport, InventoryReport, OrderReport, DashboardSummary, DashboardTodo, paths, PaymentShare, ProductTrends, RevenuePoint, RevenueReport } from "@/lib/api-types";

import type { Range } from "./period";
import type { Interval } from "./series";

export type CompareParam = NonNullable<paths["/admin/dashboard/summary"]["get"]["parameters"]["query"]["compare"]>;
export type GroupBy = NonNullable<paths["/admin/reports/revenue"]["get"]["parameters"]["query"]["groupBy"]>;

const dashboardKey = ["admin", "dashboard"];

/** @param enabled thanh menu gọi ở mọi trang, người không có quyền xem tổng quan thì đừng hỏi */
export const useTodo = (enabled = true) =>
  useQuery<DashboardTodo, ApiError>({
    queryKey: [...dashboardKey, "todo"],
    queryFn: async () => (await unwrap(api.GET("/admin/dashboard/todo"))).data,
    // Trang này hay được mở cả ngày, đơn mới phải tự hiện ra
    refetchInterval: 60_000,
    enabled,
  });

export const useSummary = (query: Range & { compare: CompareParam }) =>
  useQuery<DashboardSummary, ApiError>({
    queryKey: [...dashboardKey, "summary", query],
    queryFn: async () => (await unwrap(api.GET("/admin/dashboard/summary", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });

export const useRevenuePoints = (query: Range & { compare: CompareParam; interval: Interval }) =>
  useQuery<RevenuePoint[], ApiError>({
    queryKey: [...dashboardKey, "revenue", query],
    queryFn: async () => (await unwrap(api.GET("/admin/dashboard/revenue", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });

export const useTrends = (query: Range & { compare: CompareParam; limit: number }) =>
  useQuery<ProductTrends, ApiError>({
    queryKey: [...dashboardKey, "trends", query],
    queryFn: async () => (await unwrap(api.GET("/admin/dashboard/product-trends", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });

export const usePaymentShares = (query: Range) =>
  useQuery<PaymentShare[], ApiError>({
    queryKey: [...dashboardKey, "payment-methods", query],
    queryFn: async () => (await unwrap(api.GET("/admin/dashboard/payment-methods", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });

/** Kèm cách chia trong kết quả: lúc đang tải cách chia mới thì dòng cũ vẫn phải đọc theo cách cũ. */
export const useRevenueReport = (range: Range, groupBy: GroupBy, compare: CompareParam = "PREVIOUS", enabled = true) =>
  useQuery<{ report: RevenueReport; groupBy: GroupBy }, ApiError>({
    queryKey: ["admin", "reports", "revenue", range, groupBy, compare],
    queryFn: async () => ({ report: (await unwrap(api.GET("/admin/reports/revenue", { params: { query: { ...range, groupBy, compare } } }))).data, groupBy }),
    placeholderData: keepPreviousData,
    enabled,
  });

const reportsKey = ["admin", "reports"];

export const useInventoryReport = (days: number) =>
  useQuery<InventoryReport, ApiError>({
    queryKey: [...reportsKey, "inventory", days],
    queryFn: async () => (await unwrap(api.GET("/admin/reports/inventory", { params: { query: { days } } }))).data,
    placeholderData: keepPreviousData,
  });

export const useCustomerReport = (query: Range) =>
  useQuery<CustomerReport, ApiError>({
    queryKey: [...reportsKey, "customers", query],
    queryFn: async () => (await unwrap(api.GET("/admin/reports/customers", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });

export const useOrderReport = (range: Range, compare: CompareParam = "PREVIOUS") =>
  useQuery<OrderReport, ApiError>({
    queryKey: [...reportsKey, "orders", range, compare],
    queryFn: async () => (await unwrap(api.GET("/admin/reports/orders", { params: { query: { ...range, compare } } }))).data,
    placeholderData: keepPreviousData,
  });

export const useCouponReport = (query: Range) =>
  useQuery<CouponReport, ApiError>({
    queryKey: [...reportsKey, "coupons", query],
    queryFn: async () => (await unwrap(api.GET("/admin/reports/coupons", { params: { query } }))).data,
    placeholderData: keepPreviousData,
  });
