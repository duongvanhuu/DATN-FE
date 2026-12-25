"use client";

import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { AdminCreateOrder, AdminOrder, AdminOrderPatch, AdminOrderRow, BulkResult, BulkTransitionRequest, CreateShipmentRequest, PageMeta, paths, Shipment, ShippingRate, TransitionRequest } from "@/lib/api-types";

/* Đơn hàng */

export type OrderQuery = NonNullable<paths["/admin/orders"]["get"]["parameters"]["query"]>;

export const useAdminOrders = (query: OrderQuery) =>
  useQuery<{ data: AdminOrderRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "orders", query],
    queryFn: () => unwrap(api.GET("/admin/orders", { params: { query } })),
    placeholderData: keepPreviousData,
    // Nhân viên mở trang này cả ngày, đơn mới phải tự hiện ra
    refetchInterval: 60_000,
  });

/** Chỉ hỏi có bao nhiêu đơn. */
export const useOrderCount = (query: OrderQuery) => useAdminOrders({ ...query, size: 1 }).data?.meta.totalItems;

export const adminOrderQuery = (code: string) =>
  queryOptions<AdminOrder, ApiError>({
    queryKey: ["admin", "order", code],
    queryFn: async () => (await unwrap(api.GET("/admin/orders/{code}", { params: { path: { code } } }))).data,
  });

export const createOrder = async (body: AdminCreateOrder, idempotencyKey: string): Promise<AdminOrder> =>
  (await unwrap(api.POST("/admin/orders", { params: { header: { "Idempotency-Key": idempotencyKey } }, body }))).data;

export const moveOrder = (code: string, body: TransitionRequest) => unwrap(api.POST("/admin/orders/{code}/transitions", { params: { path: { code } }, body }));

export const moveOrders = async (body: BulkTransitionRequest): Promise<BulkResult> => (await unwrap(api.POST("/admin/order-transitions", { body }))).data;

export const editOrder = (code: string, body: AdminOrderPatch) => unwrap(api.PATCH("/admin/orders/{code}", { params: { path: { code } }, body }));

export const refuseCancellation = (code: string) => unwrap(api.DELETE("/admin/orders/{code}/cancellation-request", { params: { path: { code } } }));

/** Đổi một đơn là đổi cả tồn kho, số việc cần làm, doanh thu, nên tải lại mọi thứ của trang quản trị đang mở. */
export function useRefreshAdmin() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["admin"] });
}

/** Việc của một nút bấm. Người khác vừa xử lý đơn này trước thì báo rồi tải lại, để thấy đơn đang ở đâu. */
export function useOrderAction() {
  const refresh = useRefreshAdmin();
  return useMutation<unknown, ApiError, { run: () => Promise<unknown>; done: string }>({
    mutationFn: ({ run }) => run(),
    onSuccess: (_, { done }) => void toast.success(done),
    onError: (error) => void toast.error(error.code === "VERSION_CONFLICT" ? "Người khác vừa xử lý đơn này. Trang đã tải lại, bạn xem rồi bấm tiếp" : error.message),
    onSettled: refresh,
  });
}

/* Vận đơn */

export type ShipmentQuery = NonNullable<paths["/admin/shipments"]["get"]["parameters"]["query"]>;

export const useShipments = (query: ShipmentQuery) =>
  useQuery<{ data: Shipment[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "shipments", query],
    queryFn: () => unwrap(api.GET("/admin/shipments", { params: { query } })),
    placeholderData: keepPreviousData,
  });

export const createShipment = (code: string, body: CreateShipmentRequest) => unwrap(api.POST("/admin/orders/{code}/shipments", { params: { path: { code } }, body }));

export const cancelShipment = (id: number) => unwrap(api.POST("/admin/shipments/{id}/cancellation", { params: { path: { id } } }));

/* Phí giao hàng */

export const shippingRatesKey = ["admin", "shipping-rates"];

export const useShippingRates = () =>
  useQuery<ShippingRate[], ApiError>({
    queryKey: shippingRatesKey,
    queryFn: async () => (await unwrap(api.GET("/admin/shipping-rates"))).data,
    // Đang sửa dở mà bảng tự tải lại thì mất phần vừa gõ
    refetchOnWindowFocus: false,
  });

/** Gửi cả bảng, backend thay toàn bộ. */
export const saveShippingRates = async (rates: ShippingRate[]): Promise<ShippingRate[]> => (await unwrap(api.PUT("/admin/shipping-rates", { body: { rates } }))).data;
