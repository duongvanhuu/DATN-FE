import type { AdminOrder, AdminOrderRow, BulkTransitionRequest } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

export type Transition = AdminOrder["allowedTransitions"][number];

type OrderInHand = Pick<AdminOrder, "status" | "allowedTransitions" | "fulfillmentType" | "shipment" | "paymentMethod" | "paymentStatus" | "totals" | "paidAmount">;

export type MainStep = { to: "CONFIRMED" | "PACKED" | "SHIPPING" | "DELIVERED" | "SHIPMENT"; label: string; note: string };

/**
 * Nút lớn nhất trên trang đơn: việc phải làm tiếp theo. Bước nào bấm được là do backend nói qua `allowedTransitions`,
 * riêng việc tạo vận đơn không phải một trạng thái nên phải tự nhận ra. `null` là không còn gì để làm.
 */
export function mainStep(order: OrderInHand): MainStep | null {
  const can = (to: Transition) => order.allowedTransitions.includes(to);
  const isPickup = order.fulfillmentType === "PICKUP";
  if (can("CONFIRMED")) return { to: "CONFIRMED", label: "Xác nhận đơn", note: "Hàng đã được giữ từ lúc khách đặt." };
  if (can("PACKED")) return { to: "PACKED", label: "Đóng gói xong", note: isPickup ? "Khách nhận email mời tới lấy hàng." : "Sau bước này khách không tự xin huỷ được nữa." };
  if (can("SHIPPING")) return { to: "SHIPPING", label: "Giao hàng đi", note: "Trừ tồn kho, và gửi email kèm mã vận đơn cho khách." };
  if (order.status === "PACKED" && !isPickup && !order.shipment) return { to: "SHIPMENT", label: "Tạo vận đơn", note: "Có vận đơn rồi mới cho hàng đi được." };
  if (can("DELIVERED")) return { to: "DELIVERED", label: isPickup ? "Khách đã lấy hàng" : "Đã giao xong", note: isPickup ? "Trừ tồn kho và tính vào doanh thu hôm nay." : "Tính vào doanh thu hôm nay." };
  return null;
}

/** Tiền còn phải thu lúc trao hàng. Đơn đã trả trước thì bằng 0. */
export const amountToCollect = ({ paymentMethod, totals, paidAmount }: Pick<OrderInHand, "paymentMethod" | "totals" | "paidAmount">) =>
  paymentMethod === "COD" || paymentMethod === "CASH" ? Math.max(totals.grandTotal - paidAmount, 0) : 0;

/** Dòng tiền in trên phiếu đóng gói. Người gói hàng chỉ có tờ giấy này, nên đơn chưa trả hoặc đã huỷ phải nói rõ. */
export function slipMoney(order: OrderInHand) {
  if (order.status === "CANCELLED") return "Đơn đã huỷ, không gói";
  if (order.status === "PENDING_PAYMENT") return "Chưa trả tiền, chưa gói";
  const amount = amountToCollect(order);
  return amount > 0 ? formatMoney(amount) : "0đ, đã trả";
}

/** Bấm "đã giao" với đơn trả khi nhận là xác nhận luôn đã cầm tiền, nên câu hỏi phải nói đúng số tiền. */
export function handOverQuestion(order: OrderInHand) {
  const amount = amountToCollect(order);
  return amount > 0
    ? { title: `Đã thu đủ ${formatMoney(amount)}?`, description: "Bấm nút này là xác nhận khách đã nhận hàng và cửa hàng đã cầm tiền. Không quay lại bước trước được.", confirmLabel: "Đã giao và đã thu tiền" }
    : { title: "Khách đã nhận hàng?", description: "Không quay lại bước trước được.", confirmLabel: "Đã giao" };
}

/** Đang giữ của khách nhiều hơn số phải thu. Đơn huỷ, đơn trả về thì không phải thu đồng nào. */
export function amountToRefund({ status, paidAmount, refundedAmount, totals }: Pick<AdminOrder, "status" | "paidAmount" | "refundedAmount" | "totals">) {
  const due = status === "CANCELLED" || status === "RETURNED" ? 0 : totals.grandTotal;
  return Math.max(paidAmount - refundedAmount - due, 0);
}

export const FLAGS: Record<AdminOrderRow["flags"][number], string> = {
  CANCEL_REQUESTED: "Khách xin huỷ",
  DELIVERY_PROBLEM: "Giao có vấn đề",
  NEEDS_REFUND: "Cần hoàn tiền",
  PAYMENT_REVIEW: "Kiểm tra thanh toán",
};

/** Làm được cho nhiều đơn một lúc, và đơn nào đang ở bước nào thì làm được. */
export const BULK_STEPS: { from: AdminOrderRow["status"]; to: BulkTransitionRequest["to"]; label: string; done: string }[] = [
  { from: "PENDING", to: "CONFIRMED", label: "Xác nhận", done: "Đã xác nhận" },
  { from: "CONFIRMED", to: "PACKED", label: "Đóng gói xong", done: "Đã đóng gói" },
];
