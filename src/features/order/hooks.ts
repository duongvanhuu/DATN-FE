"use client";

import { keepPreviousData, queryOptions, useIsMutating, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CancelResult, Cart, CartItemInput, CartItemPatch, CreateOrderRequest, CreatePaymentRequest, CreateReturnRequest, Order, OrderCreated, OrderLookupRequest, OrderLookupResult, OrderSummary, PageMeta, paths, PaymentAction, PaymentStatusResult, PickupLocation, Quote, QuoteRequest, Return } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";
import { useSharedQuery } from "@/lib/use-shared-query";

/* Giỏ hàng */

let isOrderUnsure = false;
/**
 * Đã bấm Đặt hàng mà chưa có câu trả lời, hoặc mạng đứt nên không biết đơn vào chưa. Trong lúc này không tự tải lại giỏ:
 * giỏ có thể đã trống, form biến mất trước khi khách kịp bấm lại để hỏi kết quả.
 */
export const setOrderUnsure = (value: boolean) => {
  isOrderUnsure = value;
};

export const cartQuery = queryOptions<Cart, ApiError>({
  queryKey: ["cart"],
  queryFn: async () => (await unwrap(api.GET("/cart"))).data,
  refetchOnReconnect: () => !isOrderUnsure,
  // Đặt hàng ở tab khác rồi quay lại tab này thì phải thấy giỏ đã trống, không thì bấm Đặt hàng lần nữa là ra đơn thứ hai
  refetchOnWindowFocus: () => (isOrderUnsure ? false : "always"),
});

export const useCart = (options?: { enabled?: boolean; refetchOnMount?: "always" }) => useSharedQuery({ ...cartQuery, ...options });

/** `scope`: khách bấm nhanh thì các lệnh sửa giỏ chạy lần lượt, không vượt nhau. */
const cartMutation = { mutationKey: ["cart"], scope: { id: "cart" } };

/** Đang có lệnh sửa giỏ chưa xong, tiền trên màn hình chưa chắc đúng. */
export const useIsCartChanging = () => useIsMutating({ mutationKey: cartMutation.mutationKey }) > 0;

/** Mọi API sửa giỏ đều trả lại cả giỏ, nên ghi thẳng vào cache, không phải tải lại. */
function useCartSync() {
  const queryClient = useQueryClient();
  // Còn lệnh khác đang chờ thì câu trả lời này đã cũ, ghi vào là số khách vừa bấm nhảy lùi lại
  const isLast = () => queryClient.isMutating({ mutationKey: cartMutation.mutationKey }) === 1;
  return {
    onSuccess: (cart: Cart) => {
      if (isLast()) queryClient.setQueryData(cartQuery.queryKey, cart);
    },
    reload: () => queryClient.invalidateQueries({ queryKey: cartQuery.queryKey }),
  };
}

export function useAddCartItem() {
  const { onSuccess } = useCartSync();
  return useMutation<Cart, ApiError, CartItemInput>({
    ...cartMutation,
    mutationFn: async (body) => (await unwrap(api.POST("/cart/items", { body }))).data,
    onSuccess,
  });
}

/** Đổi ngay trên màn hình. Backend từ chối thì tải lại giỏ để số trên màn hình đúng trở lại. */
export function useUpdateCartItem() {
  const queryClient = useQueryClient();
  const { onSuccess, reload } = useCartSync();
  return useMutation<Cart, ApiError, CartItemPatch & { variantId: number }>({
    ...cartMutation,
    mutationFn: async ({ variantId, ...body }) => (await unwrap(api.PATCH("/cart/items/{variantId}", { params: { path: { variantId } }, body }))).data,
    onMutate: async ({ variantId, ...patch }) => {
      await queryClient.cancelQueries({ queryKey: cartQuery.queryKey });
      queryClient.setQueryData(cartQuery.queryKey, (cart) =>
        cart && {
          ...cart,
          items: cart.items.map((line) => (line.variantId === variantId ? { ...line, ...patch, lineTotal: line.unitPrice * (patch.quantity ?? line.quantity) } : line)),
        },
      );
    },
    onSuccess,
    onError: (error) => {
      toast.error(error.message);
      return reload();
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();
  const { onSuccess, reload } = useCartSync();
  return useMutation<Cart, ApiError, number>({
    ...cartMutation,
    mutationFn: async (variantId) => (await unwrap(api.DELETE("/cart/items/{variantId}", { params: { path: { variantId } } }))).data,
    onMutate: async (variantId) => {
      await queryClient.cancelQueries({ queryKey: cartQuery.queryKey });
      queryClient.setQueryData(cartQuery.queryKey, (cart) => cart && { ...cart, items: cart.items.filter((line) => line.variantId !== variantId) });
    },
    onSuccess,
    onError: (error) => {
      toast.error(error.message);
      return reload();
    },
  });
}

/** Mua lại đơn cũ: cả đơn vào giỏ một lần. Món đã hết vẫn vào giỏ, kèm lý do để khách tự bỏ. */
export function useReorder({ code, token }: OrderKey) {
  const { onSuccess } = useCartSync();
  return useMutation<Cart, ApiError>({
    ...cartMutation,
    mutationFn: async () => (await unwrap(api.POST("/orders/{code}/cart-items", { params: { path: { code } }, headers: tokenHeader(token) }))).data,
    onSuccess,
    onError: (error) => toast.error(error.message),
  });
}

/** Cho mọi dòng đã ghép của một danh sách linh kiện vào giỏ. Món đã có trong giỏ thì lấy số lớn hơn, nên bấm lại không thành gấp đôi. */
export function useAddBomToCart(bomId: number) {
  const { onSuccess } = useCartSync();
  return useMutation<Cart, ApiError>({
    ...cartMutation,
    mutationFn: async () => (await unwrap(api.POST("/me/boms/{bomId}/cart-items", { params: { path: { bomId } } }))).data,
    onSuccess,
    onError: (error) => toast.error(error.message),
  });
}

/* Đặt hàng */

/** Tính thử tiền. Không giữ hàng, nên gọi lại mỗi khi giỏ, nơi nhận hoặc mã giảm giá đổi. */
/** @param waitMs chờ người ta gõ xong số lượng, mã giảm giá rồi mới hỏi, khỏi gửi một lần cho mỗi phím */
export const useQuote = (request: QuoteRequest | null, enabled: boolean, waitMs = 0) =>
  useQuery<Quote | null, ApiError>({
    queryKey: ["quote", request],
    queryFn: async ({ signal }) => {
      if (waitMs > 0) await new Promise((resolve) => setTimeout(resolve, waitMs));
      signal.throwIfAborted();
      return request ? (await unwrap(api.POST("/checkout/quotes", { body: request, signal }))).data : null;
    },
    enabled: enabled && request !== null,
    // Đang tính lại thì vẫn hiện số cũ (làm mờ), đỡ nhảy giao diện
    placeholderData: keepPreviousData,
    staleTime: 0,
  });

export const usePickupLocations = (enabled: boolean) =>
  useQuery<PickupLocation[], ApiError>({
    queryKey: ["pickup-locations"],
    queryFn: async () => (await unwrap(api.GET("/pickup-locations"))).data,
    enabled,
  });

export const placeOrder = async (body: CreateOrderRequest, idempotencyKey: string): Promise<OrderCreated> =>
  (await unwrap(api.POST("/orders", { params: { header: { "Idempotency-Key": idempotencyKey } }, body }))).data;

/* Đơn đã đặt. `token` là mã xem đơn của khách vãng lai, đã đăng nhập thì không cần. */

export type OrderKey = { code: string; token: string | null };

const tokenHeader = (token: string | null) => (token ? { "X-Order-Token": token } : undefined);

export const useOrder = ({ code, token }: OrderKey) =>
  useQuery<Order, ApiError>({
    // Kèm token: mở nhầm đường dẫn thiếu token rồi mở lại đúng thì phải hỏi lại, không dùng lỗi cũ
    queryKey: ["order", code, token],
    queryFn: async () => (await unwrap(api.GET("/orders/{code}", { params: { path: { code } }, headers: tokenHeader(token) }))).data,
    // Khách vừa trả tiền xong rồi mở đơn: dùng bản cũ 30 giây như mặc định thì vẫn thấy mời trả tiền
    staleTime: 0,
  });

/** Đơn của tài khoản đang đăng nhập, mới nhất trước. */
export const useMyOrders = (query: NonNullable<paths["/me/orders"]["get"]["parameters"]["query"]>) =>
  useQuery<{ data: OrderSummary[]; meta: PageMeta }, ApiError>({
    queryKey: ["my-orders", query],
    queryFn: () => unwrap(api.GET("/me/orders", { params: { query } })),
    placeholderData: keepPreviousData,
  });

/** Đơn mới đặt thì huỷ ngay, đang chuẩn bị hàng thì chỉ là lời xin huỷ, chờ cửa hàng đồng ý. */
export function useCancelOrder({ code, token }: OrderKey) {
  const queryClient = useQueryClient();
  return useMutation<CancelResult, ApiError, string>({
    mutationFn: async (reason) => (await unwrap(api.POST("/orders/{code}/cancellation", { params: { path: { code } }, body: { reason }, headers: tokenHeader(token) }))).data,
    onSuccess: ({ pendingApproval, refundExpected }) =>
      void toast.success(pendingApproval ? "Đã gửi yêu cầu huỷ, cửa hàng sẽ trả lời bạn" : refundExpected > 0 ? `Đã huỷ đơn. Cửa hàng sẽ hoàn lại ${formatMoney(refundExpected)}` : "Đã huỷ đơn"),
    onError: (error) => void toast.error(error.message),
    // Lỗi cũng tải lại: thường là cửa hàng vừa gói xong nên không huỷ được nữa
    onSettled: () => Promise.all([["order", code], ["payment-status", code], ["my-orders"]].map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  });
}

/** Các yêu cầu trả hàng của đơn, mới nhất trước. */
export const useReturns = ({ code, token }: OrderKey, enabled: boolean) =>
  useQuery<Return[], ApiError>({
    queryKey: ["order", code, token, "returns"],
    queryFn: async () => (await unwrap(api.GET("/orders/{code}/returns", { params: { path: { code } }, headers: tokenHeader(token) }))).data,
    enabled,
    staleTime: 0,
  });

export function useCreateReturn({ code, token }: OrderKey) {
  const queryClient = useQueryClient();
  return useMutation<Return, ApiError, CreateReturnRequest>({
    mutationFn: async (body) => (await unwrap(api.POST("/orders/{code}/returns", { params: { path: { code } }, body, headers: tokenHeader(token) }))).data,
    onSuccess: (created) => void toast.success(`Đã gửi yêu cầu ${created.code}, cửa hàng sẽ trả lời bạn`),
    // Không ghi lỗi trong form: tải lại đơn xong mà hết trả được thì form đóng, câu báo lỗi mất theo
    onError: (error) => void toast.error(error.message),
    // Lỗi cũng tải lại: thường là đơn vừa hết hạn trả, hoặc món đó đã nằm trong yêu cầu khác
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["order", code] }),
  });
}

export const lookupOrder = async (body: OrderLookupRequest): Promise<OrderLookupResult> => (await unwrap(api.POST("/orders/lookups", { body }))).data;

/** @param pollMs bao lâu hỏi lại một lần, `false` là thôi hỏi */
export const usePaymentStatus = ({ code, token }: OrderKey, pollMs: (status: PaymentStatusResult | undefined) => number | false) =>
  useQuery<PaymentStatusResult, ApiError>({
    queryKey: ["payment-status", code],
    queryFn: async () => (await unwrap(api.GET("/orders/{code}/payment-status", { params: { path: { code } }, headers: tokenHeader(token) }))).data,
    refetchInterval: (query) => pollMs(query.state.data),
    staleTime: 0,
  });

/** Trả lại lần nữa, hoặc đổi sang cách khác. */
export function useCreatePayment({ code, token }: OrderKey) {
  const queryClient = useQueryClient();
  return useMutation<PaymentAction, ApiError, CreatePaymentRequest["provider"]>({
    mutationFn: async (provider) => (await unwrap(api.POST("/orders/{code}/payments", { params: { path: { code } }, body: { provider }, headers: tokenHeader(token) }))).data,
    onError: (error) => toast.error(error.message),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["payment-status", code] }),
  });
}
