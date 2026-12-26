import type { Order } from "@/lib/api-types";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";

import { amountDue, amountToCollect, amountToRefund } from "./money";

/** Một, hai câu cho khách biết đơn đang ở đâu và họ có phải làm gì không. */
export function orderMessage(order: Order): string {
  const collect = amountToCollect(order);
  const refund = amountToRefund(order);
  const isPickup = order.fulfillmentType === "PICKUP";
  const sentences: Record<Order["status"], (string | false)[]> = {
    PENDING_PAYMENT: isUnderReview(order)
      ? ["Cửa hàng đang kiểm tra khoản tiền bạn đã trả, bạn không cần trả thêm"]
      : order.paidAmount > order.refundedAmount
        ? // Đang giữ tiền của khách nên đơn không tự huỷ khi quá hạn
          [`Cửa hàng đã nhận ${formatMoney(order.paidAmount - order.refundedAmount)}, đơn chờ bạn trả nốt ${formatMoney(amountDue(order))}`]
        : [`Đơn chờ bạn trả ${formatMoney(amountDue(order))}`, order.paymentDueAt !== null && `trước ${formatDateTime(order.paymentDueAt)}, quá hạn thì đơn tự huỷ`],
    PENDING: ["Cửa hàng đã giữ hàng cho bạn và đang xem đơn"],
    CONFIRMED: ["Cửa hàng đang chuẩn bị hàng"],
    PACKED: [isPickup ? "Hàng đã sẵn sàng, bạn tới cửa hàng và đọc mã đơn để nhận" : "Hàng đã gói xong, chờ giao đi"],
    SHIPPING: ["Hàng đang trên đường tới bạn"],
    DELIVERED: ["Bạn đã nhận hàng"],
    COMPLETED: ["Bạn đã nhận hàng"],
    CANCELLED: ["Đơn đã huỷ, cửa hàng không giữ hàng nữa"],
    RETURNED: [wasDelivered(order) ? "Bạn đã trả lại hàng" : "Hàng không giao được và đã về lại cửa hàng"],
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

/** Cổng nói đã trừ tiền nhưng số tiền chưa rõ. Mời trả nữa là khách mất tiền hai lần. */
const isUnderReview = ({ payments }: Order) => payments.some(({ status }) => status === "REVIEW");

/** Đơn "đã trả hàng" có hai cách: giao không được, hoặc khách nhận rồi trả lại. */
const wasDelivered = ({ timeline }: Order) => timeline.some(({ status }) => status === "DELIVERED");

/** Đơn đang chuẩn bị mà không còn nút xin huỷ, nghĩa là khách đã xin và cửa hàng chưa trả lời. */
export const isCancelRequested = ({ status, allowedActions }: Pick<Order, "status" | "allowedActions">) => status === "CONFIRMED" && !allowedActions.includes("REQUEST_CANCEL");
