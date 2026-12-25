import type { AdminPayment } from "@/lib/api-types";

type Attempt = Pick<AdminPayment, "provider" | "status">;

const isGateway = ({ provider }: Attempt) => provider === "VNPAY" || provider === "MOMO";

/**
 * Nhân viên tự ghi nhận được khoản nào. Chuyển khoản thì cả lần đã hết hiệu lực: khách chuyển muộn, tiền vẫn về thật.
 * VNPAY, MoMo có cổng báo, nên chỉ khoản cổng báo sai số tiền mới cần người xem.
 */
export const canConfirm = (payment: Attempt) =>
  payment.provider === "BANK_TRANSFER" ? payment.status !== "SUCCEEDED" : isGateway(payment) ? payment.status === "REVIEW" : payment.status === "PENDING";

/** Khách nói đã trả mà đơn vẫn chờ thì hỏi thẳng cổng. */
export const canReconcile = (payment: Attempt) => isGateway(payment) && payment.status !== "SUCCEEDED";

/** Phải nhìn vào đâu trước khi bấm. Trả khi nhận thì thường không bấm nút này, nên nói rõ khi nào mới dùng. */
export function confirmHint({ provider, merchantRef }: Pick<AdminPayment, "provider" | "merchantRef">) {
  if (provider === "BANK_TRANSFER") return `Mở sao kê ngân hàng, tìm khoản có nội dung ${merchantRef}.`;
  if (provider === "VNPAY" || provider === "MOMO") return `Mở trang quản lý của cổng thanh toán, tìm giao dịch ${merchantRef} và xem số tiền thật.`;
  return "Chỉ dùng khi khách đã trả trước. Thu tiền lúc giao thì bấm Đã giao xong, không bấm ở đây.";
}

/** Câu báo sau khi hỏi cổng. */
export const RECONCILED: Record<AdminPayment["status"], string> = {
  SUCCEEDED: "Cổng báo khách đã trả, đơn đã được ghi nhận",
  PENDING: "Cổng báo khách chưa trả",
  FAILED: "Cổng báo giao dịch không thành công",
  EXPIRED: "Cổng báo khách chưa trả",
  REVIEW: "Số tiền ở cổng không khớp với đơn, cần kiểm tra",
};
