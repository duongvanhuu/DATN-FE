import type { Order, OrderItem, Return } from "@/lib/api-types";

export type ReturnStatus = Return["status"];
export type ReturnReason = Return["reason"];

export const RETURN_STATUSES = ["REQUESTED", "APPROVED", "RECEIVED", "COMPLETED", "REJECTED"] as const satisfies ReturnStatus[];

export const RETURN_STATUS: Record<ReturnStatus, string> = {
  REQUESTED: "Chờ duyệt",
  APPROVED: "Chờ hàng về",
  RECEIVED: "Chờ hoàn tiền",
  COMPLETED: "Đã xong",
  REJECTED: "Không nhận trả",
};

export const RETURN_REASONS = ["DEFECTIVE", "WRONG_ITEM", "NOT_AS_DESCRIBED", "CHANGED_MIND", "OTHER"] as const satisfies ReturnReason[];

export const RETURN_REASON: Record<ReturnReason, string> = {
  DEFECTIVE: "Hàng lỗi, không chạy",
  WRONG_ITEM: "Giao sai món",
  NOT_AS_DESCRIBED: "Không đúng mô tả",
  CHANGED_MIND: "Mua nhầm, không cần nữa",
  OTHER: "Lý do khác",
};

/** Lỗi của cửa hàng thì khách không phải chịu phí giao hàng. */
const isShopFault = (reason: ReturnReason) => reason === "DEFECTIVE" || reason === "WRONG_ITEM" || reason === "NOT_AS_DESCRIBED";

/** Khách đã trả bao nhiêu cho chừng này cái, sau khi trừ phần giảm giá của chúng. */
const paidFor = ({ unitPrice, allocatedDiscount, quantity }: OrderItem, count: number) => unitPrice * count - Math.floor((allocatedDiscount * count) / quantity);

/**
 * Tiền dự kiến hoàn, cùng cách tính với backend. Chỉ là dự kiến: số thật tính theo số hàng kho nhận được.
 *
 * @param quantities số muốn trả theo mã dòng hàng
 */
export function estimateRefund({ items, totals }: Pick<Order, "items" | "totals">, quantities: Record<number, number>, reason: ReturnReason | null) {
  let goods = 0;
  let isWholeOrder = true;
  for (const item of items) {
    const before = item.quantity - item.returnableQuantity;
    const after = before + (quantities[item.id] ?? 0);
    goods += paidFor(item, after) - paidFor(item, before);
    isWholeOrder &&= after === item.quantity;
  }
  const paidForDelivery = totals.shippingFee - totals.shippingDiscount;
  const delivery = isWholeOrder && reason !== null && isShopFault(reason) ? paidForDelivery : 0;
  return { total: goods + delivery, delivery, keepsDelivery: isWholeOrder && delivery === 0 && paidForDelivery > 0 && reason !== null };
}

export const countReturned = ({ receivedQuantity, damagedQuantity }: Return["items"][number]) => receivedQuantity + damagedQuantity;
