import type { AdminOrder, AdminPayment, Refund } from "@/lib/api-types";

import { amountToRefund } from "../money";

export const REFUND_STATUSES = ["PENDING", "PROCESSING", "SUCCEEDED", "FAILED"] as const satisfies Refund["status"][];

export const REFUND_STATUS: Record<Refund["status"], string> = {
  PENDING: "Chờ chuyển khoản",
  PROCESSING: "Chờ cổng xử lý",
  SUCCEEDED: "Đã hoàn",
  FAILED: "Không hoàn",
};

export const REFUND_METHOD: Record<Refund["method"], string> = { GATEWAY: "Qua cổng", MANUAL: "Chuyển khoản tay" };

/** Câu báo sau khi tạo lệnh hoặc hỏi lại cổng. */
export const REFUND_RESULT: Record<Refund["status"], string> = {
  PENDING: "Đã tạo lệnh. Chuyển khoản cho khách xong thì bấm Đã chuyển khoản",
  PROCESSING: "Cổng đang xử lý, hệ thống tự hỏi lại mỗi giờ",
  SUCCEEDED: "Cổng báo đã hoàn tiền cho khách",
  FAILED: "Cổng không hoàn được, xem lý do ở lệnh hoàn",
};

/** Lệnh chưa có kết quả: xác nhận hoặc bỏ được. */
export const isOpen = ({ status }: Pick<Refund, "status">) => status === "PENDING" || status === "PROCESSING";

const sum = (refunds: Refund[]) => refunds.reduce((total, { amount }) => total + amount, 0);

/** Còn phải tạo lệnh hoàn cho bao nhiêu. Lệnh đang chờ cũng tính là đã hoàn, để không ai hoàn thêm lần nữa. */
export const amountWithoutCommand = (order: AdminOrder) => Math.max(amountToRefund(order) - sum(order.refunds.filter(isOpen)), 0);

/** Cổng tìm giao dịch gốc bằng mã của chính họ, luôn là số. Mã nhân viên tự gõ thì có khi không phải. */
const canRefundAtGateway = ({ provider, providerTxnId }: AdminPayment) => (provider === "VNPAY" || provider === "MOMO") && /^\d{1,18}$/.test(providerTxnId ?? "");

export type RefundSource = { payment: AdminPayment; left: number; atGateway: boolean };

/** Các lần thanh toán còn hoàn được, lần hoàn qua cổng được đứng trước vì khách nhận tiền mà không phải cho số tài khoản. */
export function refundSources({ paymentAttempts, refunds }: Pick<AdminOrder, "paymentAttempts" | "refunds">): RefundSource[] {
  return paymentAttempts
    .filter(({ status }) => status === "SUCCEEDED")
    .map((payment) => ({
      payment,
      left: payment.amount - sum(refunds.filter(({ paymentId, status }) => paymentId === payment.id && status !== "FAILED")),
      atGateway: canRefundAtGateway(payment),
    }))
    .filter(({ left }) => left > 0)
    .sort((a, b) => Number(b.atGateway) - Number(a.atGateway));
}

/** Lý do điền sẵn, nhân viên sửa được. */
export const refundReason = ({ status, returnedAmount }: Pick<AdminOrder, "status" | "returnedAmount">) =>
  status === "CANCELLED" ? "Đơn đã huỷ" : returnedAmount > 0 ? "Khách trả hàng" : "Khách trả thừa tiền";
