import type { PaymentStatusResult } from "@/lib/api-types";

export type PaymentView =
  | "DONE" // trả khi nhận hoặc đơn 0 đồng, không phải làm gì thêm
  | "PAID"
  | "BANK_TRANSFER" // hiện mã QR, chờ tiền về
  | "CHECKING" // vừa ở cổng thanh toán về, đang hỏi lại
  | "UNKNOWN" // hỏi mãi chưa rõ
  | "FAILED"
  | "REVIEW" // tiền về nhưng lệch, cửa hàng phải xem
  | "CANCELLED";

/** Trang kết quả hiện gì. Chỉ dựa vào câu trả lời của backend, không đọc tham số cổng thanh toán gắn trên URL vì ai cũng sửa được. */
export function paymentView({ orderStatus, paymentStatus, latest }: PaymentStatusResult, hasWaitedLong: boolean): PaymentView {
  // Đơn huỷ mà đã thu tiền thì điều khách cần biết trước là tiền được hoàn, nên xét huỷ trước
  if (orderStatus === "CANCELLED") return "CANCELLED";
  if (paymentStatus !== "UNPAID") return "PAID";
  if (!latest || latest.provider === "COD" || latest.provider === "CASH") return "DONE";
  if (latest.status === "REVIEW") return "REVIEW";
  if (latest.status === "FAILED" || latest.status === "EXPIRED") return "FAILED";
  if (latest.provider === "BANK_TRANSFER") return "BANK_TRANSFER";
  return hasWaitedLong ? "UNKNOWN" : "CHECKING";
}
