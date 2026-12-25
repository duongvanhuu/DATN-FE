import type { Order } from "@/lib/api-types";

/** Tiền còn phải thu lúc trao hàng. Đơn đã trả trước thì bằng 0. */
export const amountToCollect = ({ paymentMethod, totals, paidAmount }: Pick<Order, "paymentMethod" | "totals" | "paidAmount">) =>
  paymentMethod === "COD" || paymentMethod === "CASH" ? Math.max(totals.grandTotal - paidAmount, 0) : 0;

/** Đơn trả trước còn thiếu bao nhiêu. Khách chuyển thiếu thì đơn vẫn chờ, và chỉ mời trả nốt phần này. */
export const amountDue = ({ totals, paidAmount, refundedAmount }: Pick<Order, "totals" | "paidAmount" | "refundedAmount">) => Math.max(totals.grandTotal - (paidAmount - refundedAmount), 0);

/** Đang giữ của khách nhiều hơn số phải thu. Đơn huỷ, đơn trả về thì không phải thu đồng nào. */
export function amountToRefund({ status, paidAmount, refundedAmount, totals }: Pick<Order, "status" | "paidAmount" | "refundedAmount" | "totals">) {
  const due = status === "CANCELLED" || status === "RETURNED" ? 0 : totals.grandTotal;
  return Math.max(paidAmount - refundedAmount - due, 0);
}
