import type { AdminPayment, Order, PaymentShare, ShipmentInfo } from "@/lib/api-types";

export type OrderStatus = Order["status"];

/** Thứ tự một đơn đi qua, hai trạng thái hỏng nằm cuối. */
export const ORDER_STATUSES = ["PENDING_PAYMENT", "PENDING", "CONFIRMED", "PACKED", "SHIPPING", "DELIVERED", "COMPLETED", "CANCELLED", "RETURNED"] as const satisfies OrderStatus[];

/** Trùng chữ với `OrderStatus` của backend, vì lịch sử đơn và email dùng đúng các chữ đó. */
export const ORDER_STATUS: Record<OrderStatus, string> = {
  PENDING_PAYMENT: "Chờ thanh toán",
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đang chuẩn bị hàng",
  PACKED: "Đã đóng gói",
  SHIPPING: "Đang giao",
  DELIVERED: "Đã giao",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
  RETURNED: "Đã trả hàng",
};

export const PAYMENT_STATUS: Record<Order["paymentStatus"], string> = {
  UNPAID: "Chưa trả tiền",
  PAID: "Đã trả tiền",
  PARTIALLY_REFUNDED: "Đã hoàn một phần",
  REFUNDED: "Đã hoàn hết",
};

/** Gọi theo cách tiền về tay cửa hàng, khác lời mời khách ở trang đặt hàng. */
export const PAYMENT_LABELS: Record<PaymentShare["method"], string> = {
  COD: "Thu khi giao hàng",
  CASH: "Tiền mặt tại cửa hàng",
  BANK_TRANSFER: "Chuyển khoản",
  VNPAY: "VNPAY",
  MOMO: "MoMo",
};

/** Một lần trả tiền, khác với tình trạng tiền của cả đơn. */
export const ATTEMPT_STATUS: Record<AdminPayment["status"], string> = {
  PENDING: "Đang chờ",
  SUCCEEDED: "Đã nhận tiền",
  FAILED: "Không thành công",
  // Quá giờ chưa trả, hoặc đơn huỷ rồi nên thôi chờ
  EXPIRED: "Hết hiệu lực",
  REVIEW: "Cần kiểm tra",
};

export const SHIPMENT_STATUSES = ["CREATED", "PICKED", "IN_TRANSIT", "DELIVERING", "DELIVERED", "FAILED", "RETURNING", "RETURNED", "CANCELLED", "EXCEPTION"] as const satisfies ShipmentInfo["status"][];

export const SHIPMENT_STATUS: Record<ShipmentInfo["status"], string> = {
  CREATED: "Đã tạo vận đơn",
  PICKED: "Đã lấy hàng",
  IN_TRANSIT: "Đang chuyển hàng",
  DELIVERING: "Đang giao",
  DELIVERED: "Đã giao",
  FAILED: "Giao không thành công",
  RETURNING: "Đang chuyển trả",
  RETURNED: "Đã trả về cửa hàng",
  CANCELLED: "Đã huỷ",
  EXCEPTION: "Có sự cố",
};
