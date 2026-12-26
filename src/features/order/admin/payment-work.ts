import type { AdminPayment } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

type Attempt = Pick<AdminPayment, "provider" | "status">;

const isGateway = ({ provider }: Attempt) => provider === "VNPAY" || provider === "MOMO";

/**
 * Nhân viên tự ghi nhận được khoản nào. Chuyển khoản thì cả lần đã hết hiệu lực: khách chuyển muộn, tiền vẫn về thật.
 * VNPAY, MoMo có cổng báo, nên chỉ khoản cổng báo sai số tiền mới cần người xem.
 */
export const canConfirm = (payment: Attempt) =>
  payment.provider === "BANK_TRANSFER" ? payment.status !== "SUCCEEDED" : isGateway(payment) ? payment.status === "REVIEW" : payment.status === "PENDING";

/** Khoản cổng báo sai số tiền, xem lại thì không có đồng nào về: đóng để đơn đi tiếp hoặc tự huỷ. */
export const canReject = (payment: Attempt) => payment.status === "REVIEW";

/** Khách nói đã trả mà đơn vẫn chờ thì hỏi thẳng cổng. */
export const canReconcile = (payment: Attempt) => isGateway(payment) && payment.status !== "SUCCEEDED";

/** Phải nhìn vào đâu trước khi bấm. Trả khi nhận thì thường không bấm nút này, nên nói rõ khi nào mới dùng. */
export function confirmHint({ provider, merchantRef }: Pick<AdminPayment, "provider" | "merchantRef">) {
  if (provider === "BANK_TRANSFER") return `Mở sao kê ngân hàng, tìm khoản có nội dung ${merchantRef}.`;
  if (provider === "VNPAY" || provider === "MOMO") return `Mở trang quản lý của cổng thanh toán, tìm giao dịch ${merchantRef} và xem số tiền thật.`;
  return "Chỉ dùng khi khách đã trả trước. Thu tiền lúc giao thì bấm Đã giao xong, không bấm ở đây.";
}

/** Số tiền trên sao kê khác số phải trả thì báo trước chuyện gì xảy ra với đơn. Đúng số thì không cần nói. */
export function amountNote({ provider, status, amount }: Pick<AdminPayment, "provider" | "status" | "amount">, received: number | null) {
  if (received === null || received === amount) return null;
  if (received > amount) return `Thừa ${formatMoney(received - amount)}, đơn sẽ có cờ cần hoàn tiền`;
  const short = `Thiếu ${formatMoney(amount - received)}`;
  if (provider === "COD" || provider === "CASH") return `${short}. Đơn trả khi nhận phải nhận đủ mới ghi được`;
  // Lần trả đã hết hiệu lực có thể của đơn đã huỷ hoặc đã trả đủ bằng lần khác, không đoán đơn sẽ đi đâu
  return status === "EXPIRED" || status === "FAILED" ? short : `${short}, đơn vẫn chờ khách trả nốt`;
}

/** Câu báo sau khi hỏi cổng. */
export const RECONCILED: Record<AdminPayment["status"], string> = {
  SUCCEEDED: "Cổng báo khách đã trả, đơn đã được ghi nhận",
  PENDING: "Cổng báo khách chưa trả",
  FAILED: "Cổng báo giao dịch không thành công",
  EXPIRED: "Cổng báo khách chưa trả",
  REVIEW: "Số tiền ở cổng không khớp với đơn, cần kiểm tra",
};
