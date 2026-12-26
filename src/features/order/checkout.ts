import { z } from "zod";

import { email, fullName, invoiceSchema, phone } from "@/features/account/schemas";
import { ApiError } from "@/lib/api-client";
import type { CartItemInput, CreateOrderRequest, InvoiceInput, PaymentOption, Quote, QuoteRequest, StoreInfo } from "@/lib/api-types";

/** Tên các ô trùng với `CreateOrderRequest`, nên lỗi backend trả về tự rơi vào đúng ô. */
export type CheckoutValues = {
  fulfillmentType: "DELIVERY" | "PICKUP";
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: { provinceId: number; wardId: number; street: string };
  warehouseId: number;
  customerNote: string;
  wantsInvoice: boolean;
  invoice: InvoiceInput;
  accepted: boolean;
};

export type PaymentMethod = PaymentOption["method"];

const common = {
  customerName: fullName,
  customerPhone: phone,
  customerEmail: email,
  customerNote: z.string().trim().max(500, "Lời nhắn dài quá 500 ký tự"),
  invoice: invoiceSchema.nullable(),
  accepted: z.literal(true, "Cần đồng ý để đặt hàng"),
};

const delivery = z.object({
  ...common,
  fulfillmentType: z.literal("DELIVERY"),
  shippingAddress: z.object({
    provinceId: z.number().min(1, "Chọn tỉnh, thành phố"),
    wardId: z.number().min(1, "Chọn phường, xã"),
    street: z.string().trim().min(1, "Nhập số nhà, tên đường").max(255, "Địa chỉ dài quá 255 ký tự"),
  }),
});

const pickup = z.object({ ...common, fulfillmentType: z.literal("PICKUP"), warehouseId: z.number().min(1, "Chọn cửa hàng tới lấy") });

/**
 * Tới lấy thì không bắt điền địa chỉ, và ngược lại. Không tích xuất hoá đơn thì không xét các ô của công ty.
 * Form luôn giữ đủ mọi phần để khách đổi qua đổi lại không mất chữ đã gõ, nên phần không dùng được bỏ ở đây.
 */
export const checkoutSchema = z.preprocess(
  ({ wantsInvoice, ...values }: CheckoutValues) => ({ ...values, invoice: wantsInvoice ? values.invoice : null }),
  z.discriminatedUnion("fulfillmentType", [delivery, pickup]),
);

export type Checkout = z.infer<typeof checkoutSchema>;

type Place = Pick<CheckoutValues, "fulfillmentType" | "warehouseId"> & { shippingAddress: { provinceId: number; wardId: number } };

type Discounts = { couponCode: string; pointsToUse?: number; customerPhone?: string };

/**
 * Chưa chọn xong nơi nhận thì backend chưa tính được phí ship, trả về null để khỏi hỏi.
 * Số điện thoại chỉ gửi khi có mã giảm giá và số đã gõ đủ: backend đếm lượt dùng mã theo số này,
 * nên mã đã hết lượt bị từ chối ngay ở giỏ chứ không đợi tới lúc bấm đặt hàng.
 */
export function toQuoteRequest(items: CartItemInput[], place: Place, { couponCode, pointsToUse = 0, customerPhone = "" }: Discounts): QuoteRequest | null {
  if (items.length === 0) return null;
  const { provinceId, wardId } = place.shippingAddress;
  const number = phone.safeParse(customerPhone);
  const discounts = { ...(couponCode && { couponCode }), ...(couponCode && number.success && { customerPhone: number.data }), ...(pointsToUse > 0 && { pointsToUse }) };
  if (place.fulfillmentType === "PICKUP") return place.warehouseId ? { items, fulfillmentType: "PICKUP", warehouseId: place.warehouseId, ...discounts } : null;
  return provinceId && wardId ? { items, fulfillmentType: "DELIVERY", provinceId, wardId, ...discounts } : null;
}

export function toOrderRequest(checkout: Checkout, items: CartItemInput[], quote: Quote, paymentMethod: PaymentMethod): CreateOrderRequest {
  const { customerName, customerPhone, customerEmail, customerNote, invoice } = checkout;
  return {
    items,
    customerName,
    customerPhone,
    customerEmail,
    paymentMethod,
    // Số tiền khách đang nhìn thấy. Backend tính lại, khác thì từ chối chứ không tự thu số khác
    expectedGrandTotal: quote.totals.grandTotal,
    acceptedPolicyIds: quote.requiredPolicyIds,
    ...(quote.coupon?.applied && { couponCode: quote.coupon.code }),
    ...(quote.points && quote.points.used > 0 && { pointsToUse: quote.points.used }),
    ...(customerNote && { customerNote }),
    ...(invoice && { invoice }),
    ...(checkout.fulfillmentType === "DELIVERY"
      ? { fulfillmentType: "DELIVERY", shippingAddress: { recipientName: customerName, phone: customerPhone, ...checkout.shippingAddress } }
      : { fulfillmentType: "PICKUP", warehouseId: checkout.warehouseId }),
  };
}

const ORDER: PaymentMethod[] = ["COD", "CASH", "BANK_TRANSFER", "VNPAY", "MOMO"];

/**
 * Các cách trả tiền để hiện ra. Đã tính tiền thì theo backend, kể cả cách không dùng được kèm lý do.
 * Chưa tính thì theo cấu hình cửa hàng. Giao tận nơi thì không có "tiền mặt tại cửa hàng", và ngược lại.
 */
export function paymentOptions(quote: Quote | undefined, store: Pick<StoreInfo, "paymentMethods">, fulfillmentType: CheckoutValues["fulfillmentType"]): PaymentOption[] {
  const options = quote?.paymentOptions ?? store.paymentMethods.map((method) => ({ method, available: true, reason: null }));
  const hidden = fulfillmentType === "DELIVERY" ? "CASH" : "COD";
  return options.filter((option) => option.method !== hidden).sort((a, b) => ORDER.indexOf(a.method) - ORDER.indexOf(b.method));
}

/**
 * Mã chống đặt trùng. Mạng đứt rồi khách bấm lại với đúng nội dung cũ thì gửi lại mã cũ, backend trả lại đơn đã tạo.
 * Đổi bất cứ thứ gì trong đơn thì phải là mã mới, không thì backend trả IDEMPOTENCY_MISMATCH.
 */
export function createOrderKeys(newKey: () => string = () => crypto.randomUUID()) {
  let last: { content: string; key: string } | null = null;
  return {
    keyFor(body: object) {
      const content = JSON.stringify(body);
      if (last?.content !== content) last = { content, key: newKey() };
      return last.key;
    },
    /** Đặt xong rồi. Lần sau mua đúng những món này là một đơn khác. */
    reset() {
      last = null;
    },
  };
}

export const isNetworkError = (error: unknown) => error instanceof ApiError && error.code === "NETWORK_ERROR";

/**
 * Mạng đứt giữa chừng thì không biết backend đã tạo đơn hay chưa. Gửi lại với đúng Idempotency-Key cũ là an toàn:
 * đơn đã tạo rồi thì nhận lại chính đơn đó.
 */
export async function sendOrder<T>(send: () => Promise<T>, waitMs = 1000): Promise<T> {
  for (let resends = 2; ; resends--) {
    try {
      return await send();
    } catch (error) {
      if (!(error instanceof ApiError) || !isNetworkError(error)) throw error;
      if (resends === 0) throw new ApiError(error.status, error.code, "Mạng đang chập chờn nên chưa biết đơn đã vào chưa. Bấm lại lần nữa, đơn không bị tạo hai lần");
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }
}

const FORM_FIELDS: Record<string, string> = {
  customerName: "customerName",
  customerPhone: "customerPhone",
  customerEmail: "customerEmail",
  customerNote: "customerNote",
  warehouseId: "warehouseId",
  "shippingAddress.recipientName": "customerName",
  "shippingAddress.phone": "customerPhone",
  "shippingAddress.provinceId": "shippingAddress.provinceId",
  "shippingAddress.wardId": "shippingAddress.wardId",
  "shippingAddress.street": "shippingAddress.street",
  "invoice.companyName": "invoice.companyName",
  "invoice.taxCode": "invoice.taxCode",
  "invoice.address": "invoice.address",
  "invoice.email": "invoice.email",
};

/** Form chỉ có một ô tên, một ô điện thoại dùng cho cả người đặt lẫn người nhận. Lỗi không thuộc ô nào thì thành câu báo chung. */
export function withFormFields(error: unknown): unknown {
  if (!(error instanceof ApiError) || error.fields.length === 0) return error;
  const fields = error.fields.flatMap(({ field, message }) => (FORM_FIELDS[field] ? [{ field: FORM_FIELDS[field], message }] : []));
  const message = fields.length > 0 ? error.message : error.fields.map((f) => f.message).join(". ");
  return new ApiError(error.status, error.code, message, fields, error.details, error.traceId);
}
