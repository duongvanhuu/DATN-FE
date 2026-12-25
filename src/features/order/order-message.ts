import type { Order } from "@/lib/api-types";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";

import { amountToCollect, amountToRefund } from "./money";

/** Một, hai câu cho khách biết đơn đang ở đâu và họ có phải làm gì không. */
export function orderMessage(order: Order): string {
  const collect = amountToCollect(order);
  const refund = amountToRefund(order);
  const isPickup = order.fulfillmentType === "PICKUP";
  const sentences: Record<Order["status"], (string | false)[]> = {
    PENDING_PAYMENT: [`Đơn chờ bạn trả ${formatMoney(order.totals.grandTotal)}`, order.paymentDueAt !== null && `trước ${formatDateTime(order.paymentDueAt)}, quá hạn thì đơn tự huỷ`],
    PENDING: ["Cửa hàng đã giữ hàng cho bạn và đang xem đơn"],
    CONFIRMED: ["Cửa hàng đang chuẩn bị hàng"],
    PACKED: [isPickup ? "Hàng đã sẵn sàng, bạn tới cửa hàng và đọc mã đơn để nhận" : "Hàng đã gói xong, chờ giao đi"],
    SHIPPING: ["Hàng đang trên đường tới bạn"],
    DELIVERED: ["Bạn đã nhận hàng"],
    COMPLETED: ["Bạn đã nhận hàng"],
    CANCELLED: ["Đơn đã huỷ, cửa hàng không giữ hàng nữa"],
    RETURNED: ["Hàng không giao được và đã về lại cửa hàng"],
  };
  const isOpen = order.status === "PENDING" || order.status === "CONFIRMED" || order.status === "PACKED" || order.status === "SHIPPING";
  return [
    sentences[order.status].filter(Boolean).join(" "),
    isOpen && !isPickup && order.estimatedDeliveryTo !== null && `Dự kiến giao trước hết ngày ${formatDate(order.estimatedDeliveryTo)}`,
    isOpen && collect > 0 && `Bạn trả ${formatMoney(collect)} khi nhận hàng`,
    refund > 0 && `Cửa hàng sẽ hoàn lại ${formatMoney(refund)} cho bạn`,
  ]
    .filter(Boolean)
    .map((sentence) => `${sentence}.`)
    .join(" ");
}

/** Đơn đang chuẩn bị mà không còn nút xin huỷ, nghĩa là khách đã xin và cửa hàng chưa trả lời. */
export const isCancelRequested = ({ status, allowedActions }: Pick<Order, "status" | "allowedActions">) => status === "CONFIRMED" && !allowedActions.includes("REQUEST_CANCEL");
