import type { Order } from "@/lib/api-types";

type Money = Pick<Order, "status" | "totals" | "paidAmount" | "refundedAmount" | "returnedAmount">;

/** Đơn đáng giá bao nhiêu lúc này: đơn huỷ thì 0, khách trả lại hàng thì trừ tiền của hàng đó. Trùng cách tính của backend. */
const amountCharged = ({ status, totals, returnedAmount }: Money) => (status === "CANCELLED" ? 0 : totals.grandTotal - returnedAmount);

/** Khách còn thiếu bao nhiêu. Khách chuyển thiếu thì đơn vẫn chờ, và chỉ mời trả nốt phần này. */
export const amountDue = (order: Money) => Math.max(amountCharged(order) - (order.paidAmount - order.refundedAmount), 0);

/** Tiền còn phải thu lúc trao hàng. Đơn trả trước thì luôn bằng 0. */
export const amountToCollect = (order: Money & Pick<Order, "paymentMethod">) => (order.paymentMethod === "COD" || order.paymentMethod === "CASH" ? amountDue(order) : 0);

/** Đang giữ của khách nhiều hơn số phải thu: đơn huỷ sau khi trả tiền, khách trả thừa, hoặc khách trả hàng. */
export const amountToRefund = (order: Money) => Math.max(order.paidAmount - order.refundedAmount - amountCharged(order), 0);
