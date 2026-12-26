import { z } from "zod";

import { email, fullName, phone } from "@/features/account/schemas";
import { parseCount } from "@/features/inventory/admin/stock-doc";
import type { ApiError } from "@/lib/api-client";
import type { AdminCreateOrder, PaymentOption, StockItem } from "@/lib/api-types";

/** Một món đang lên đơn. Số lượng giữ nguyên chữ người ta gõ, tới lúc gửi mới đổi thành số. */
export type OrderLine = { item: StockItem; quantity: string };

const noteFields = {
  couponCode: z.string().trim().max(30, "Mã dài quá 30 ký tự"),
  channelNote: z.string().trim().max(100, "Dài quá 100 ký tự"),
  internalNote: z.string().trim().max(800, "Ghi chú dài quá 800 ký tự"),
};
const common = {
  customerName: fullName,
  customerPhone: phone,
  customerEmail: z.literal("").or(email),
  warehouseId: z.number().min(1, "Chọn kho"),
  ...noteFields,
};

export type NewOrderValues = {
  fulfillmentType: "DELIVERY" | "PICKUP";
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: { provinceId: number; wardId: number; street: string };
  warehouseId: number;
  couponCode: string;
  channelNote: string;
  internalNote: string;
};

/** Khách tới lấy thì không bắt điền địa chỉ. `preprocess` chỉ để khai kiểu đầu vào là cả form. */
export const newOrderSchema = z.preprocess(
  (values: NewOrderValues) => values,
  z.discriminatedUnion("fulfillmentType", [
    z.object({
      ...common,
      fulfillmentType: z.literal("DELIVERY"),
      shippingAddress: z.object({
        provinceId: z.number().min(1, "Chọn tỉnh, thành phố"),
        wardId: z.number().min(1, "Chọn phường, xã"),
        street: z.string().trim().min(1, "Nhập số nhà, tên đường").max(255, "Địa chỉ dài quá 255 ký tự"),
      }),
    }),
    z.object({ ...common, fulfillmentType: z.literal("PICKUP") }),
  ]),
);
export type NewOrder = z.infer<typeof newOrderSchema>;

/** Lỗi của từng dòng, theo mã biến thể. */
export function checkLines(lines: OrderLine[]): Record<number, string> {
  const errors: Record<number, string> = {};
  for (const { item, quantity } of lines) {
    const count = parseCount(quantity);
    if (!count) errors[item.variantId] = quantity.trim() ? "Phải là số nguyên lớn hơn 0" : "Nhập số lượng";
    else if (count > item.available) errors[item.variantId] = item.available > 0 ? `Kho này chỉ còn ${item.available}` : "Kho này đã hết";
  }
  return errors;
}

/** Lỗi `items[0].quantity` backend trả về, đưa về đúng dòng trên màn hình. */
export function lineErrorsOf(error: ApiError, items: AdminCreateOrder["items"]): Record<number, string> {
  const errors: Record<number, string> = {};
  for (const { field, message } of error.fields) {
    const item = items[Number(/^items\[(\d+)\]/.exec(field)?.[1] ?? NaN)];
    if (item) errors[item.variantId] = message;
  }
  return errors;
}

/** Dòng đang gõ dở thì bỏ qua, để vẫn tính thử được tiền của các dòng còn lại. */
export const itemsOf = (lines: OrderLine[]) => lines.flatMap(({ item, quantity }) => (parseCount(quantity) ? [{ variantId: item.variantId, quantity: parseCount(quantity) ?? 0 }] : []));

/** @param customerId khách có tài khoản: đơn vào lịch sử của họ và tính theo giá nhóm */
export function toCreateRequest(order: NewOrder, lines: OrderLine[], paymentMethod: PaymentOption["method"], customerId?: number): AdminCreateOrder {
  const { customerName, customerPhone, customerEmail, warehouseId, couponCode, channelNote, internalNote } = order;
  return {
    items: itemsOf(lines),
    customerName,
    customerPhone,
    warehouseId,
    paymentMethod,
    fulfillmentType: order.fulfillmentType,
    ...(order.fulfillmentType === "DELIVERY" && { shippingAddress: { recipientName: customerName, phone: customerPhone, ...order.shippingAddress } }),
    ...(customerId && { customerId }),
    ...(customerEmail && { customerEmail }),
    ...(couponCode && { couponCode }),
    ...(channelNote && { channelNote }),
    ...(internalNote && { internalNote }),
  };
}

/** VNPAY, MoMo phải tự tay khách mở trang trả tiền, nên không có ở đây. Khách muốn thì vào đơn trong email để đổi. */
const STAFF_METHODS: PaymentOption["method"][] = ["COD", "CASH", "BANK_TRANSFER"];
export const staffMethods = (options: PaymentOption[]) => options.filter(({ method }) => STAFF_METHODS.includes(method));
