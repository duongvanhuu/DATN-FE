"use client";

import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { AdminCreateOrder, AdminOrder, AdminOrderPatch, AdminOrderRow, AdminPayment, BulkResult, BulkTransitionRequest, CreateRefundRequest, CreateShipmentRequest, InvoiceIssued, ManualPaymentConfirm, ManualRefundConfirm, PageMeta, paths, Refund, Return, ReturnDecision, ReturnReceipt, Shipment, ShippingRate, TransitionRequest } from "@/lib/api-types";

import { RECONCILED } from "./payment-work";
import { REFUND_RESULT } from "./refund-work";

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

export const saveInvoiceNumber = (code: string, body: InvoiceIssued) => unwrap(api.PUT("/admin/orders/{code}/invoice", { params: { path: { code } }, body }));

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

/* Tiền của đơn */

export type PaymentQuery = NonNullable<paths["/admin/payments"]["get"]["parameters"]["query"]>;

export const usePayments = (query: PaymentQuery) =>
  useQuery<{ data: AdminPayment[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "payments", query],
    queryFn: () => unwrap(api.GET("/admin/payments", { params: { query } })),
    placeholderData: keepPreviousData,
  });

export const confirmPayment = (id: number, body: ManualPaymentConfirm) => unwrap(api.POST("/admin/payments/{id}/confirmation", { params: { path: { id } }, body }));

/** Xem rồi và chắc chắn không có tiền về. Chỉ dành cho khoản cổng báo sai số tiền. */
export const rejectPayment = (id: number, reason: string) => unwrap(api.POST("/admin/payments/{id}/rejection", { params: { path: { id } }, body: { reason } }));

/** Cổng trả lời thế nào thì báo đúng thế. "Chưa trả" cũng là một câu trả lời, không phải lỗi. */
export function useReconcile() {
  const refresh = useRefreshAdmin();
  return useMutation<AdminPayment, ApiError, number>({
    mutationFn: async (id) => (await unwrap(api.POST("/admin/payments/{id}/reconciliation", { params: { path: { id } } }))).data,
    onSuccess: ({ status }) => void (status === "SUCCEEDED" ? toast.success : toast)(RECONCILED[status]),
    onError: (error) => void toast.error(error.message),
    onSettled: refresh,
  });
}

/* Trả hàng */

export type ReturnQuery = NonNullable<paths["/admin/returns"]["get"]["parameters"]["query"]>;

export const useAdminReturns = (query: ReturnQuery, enabled = true) =>
  useQuery<{ data: Return[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "returns", query],
    queryFn: () => unwrap(api.GET("/admin/returns", { params: { query } })),
    placeholderData: keepPreviousData,
    enabled,
  });

export const useReturnCount = (query: ReturnQuery) => useAdminReturns({ ...query, size: 1 }).data?.meta.totalItems;

export const adminReturnQuery = (code: string) =>
  queryOptions<Return, ApiError>({
    queryKey: ["admin", "return", code],
    queryFn: async () => (await unwrap(api.GET("/admin/returns/{code}", { params: { path: { code } } }))).data,
  });

export const decideReturn = (code: string, body: ReturnDecision) => unwrap(api.POST("/admin/returns/{code}/decision", { params: { path: { code } }, body }));

export const receiveReturn = (code: string, body: ReturnReceipt) => unwrap(api.POST("/admin/returns/{code}/receipt", { params: { path: { code } }, body }));

/* Hoàn tiền */

export type RefundQuery = NonNullable<paths["/admin/refunds"]["get"]["parameters"]["query"]>;

export const useRefunds = (query: RefundQuery) =>
  useQuery<{ data: Refund[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "refunds", query],
    queryFn: () => unwrap(api.GET("/admin/refunds", { params: { query } })),
    placeholderData: keepPreviousData,
  });

export const createRefund = async (code: string, body: CreateRefundRequest, idempotencyKey: string): Promise<Refund> =>
  (await unwrap(api.POST("/admin/orders/{code}/refunds", { params: { path: { code }, header: { "Idempotency-Key": idempotencyKey } }, body }))).data;

export const confirmRefund = (id: number, body: ManualRefundConfirm) => unwrap(api.POST("/admin/refunds/{id}/confirmation", { params: { path: { id } }, body }));

export const cancelRefund = (id: number, reason: string) => unwrap(api.POST("/admin/refunds/{id}/cancellation", { params: { path: { id } }, body: { reason } }));

export function useReconcileRefund() {
  const refresh = useRefreshAdmin();
  return useMutation<Refund, ApiError, number>({
    mutationFn: async (id) => (await unwrap(api.POST("/admin/refunds/{id}/reconciliation", { params: { path: { id } } }))).data,
    onSuccess: ({ status }) => void (status === "SUCCEEDED" ? toast.success : toast)(REFUND_RESULT[status]),
    onError: (error) => void toast.error(error.message),
    onSettled: refresh,
  });
}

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
