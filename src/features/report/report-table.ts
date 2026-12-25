import type { PaymentShare, RevenueReport, RevenueRow } from "@/lib/api-types";
import { formatDate } from "@/lib/format";

import type { GroupBy } from "./hooks";

export const GROUPS: Record<GroupBy, string> = { day: "Ngày", month: "Tháng", product: "Sản phẩm", category: "Danh mục", payment: "Cách thanh toán" };

/** Gọi theo cách tiền về tay cửa hàng, khác lời mời khách ở trang đặt hàng. */
export const PAYMENT_LABELS: Record<PaymentShare["method"], string> = {
  COD: "Thu khi giao hàng",
  CASH: "Tiền mặt tại cửa hàng",
  BANK_TRANSFER: "Chuyển khoản",
  VNPAY: "VNPAY",
  MOMO: "MoMo",
};

/** Doanh thu bằng tiền hàng trừ giảm giá trừ hàng trả, nên ba cột đó đứng liền trước nó để cộng nhẩm được. */
const COLUMNS = [
  { key: "orders", label: "Số đơn", money: false },
  { key: "quantity", label: "Số lượng", money: false },
  { key: "goodsAmount", label: "Tiền hàng", money: true },
  { key: "discount", label: "Giảm giá", money: true },
  { key: "returned", label: "Hàng trả", money: true },
  { key: "netRevenue", label: "Doanh thu", money: true },
  { key: "netBeforeTax", label: "Chưa VAT", money: true },
  { key: "cost", label: "Giá vốn", money: true },
  { key: "profit", label: "Lãi gộp", money: true },
] as const satisfies { key: keyof RevenueRow; label: string; money: boolean }[];

/** Không có quyền xem lãi thì backend trả `null`, bỏ hẳn hai cột đó thay vì để trống. */
export const columnsOf = ({ total }: RevenueReport) => COLUMNS.filter(({ key }) => total[key] !== null);

export function rowLabel({ key, name }: RevenueRow, groupBy: GroupBy): string {
  if (key === null) return "Tổng cộng";
  switch (groupBy) {
    case "day":
      return formatDate(key);
    case "month":
      return key.split("-").reverse().join("/");
    case "payment":
      return key in PAYMENT_LABELS ? PAYMENT_LABELS[key as PaymentShare["method"]] : key;
    default:
      return name ?? key;
  }
}

/**
 * Bảng dạng chữ, mỗi ô cách nhau một dấu Tab. Số để nguyên cho Excel cộng được.
 * Không dùng dấu phẩy vì Excel đặt tiếng Việt đợi dấu chấm phẩy, còn Excel tiếng Anh đợi dấu phẩy.
 */
export function toTabbedText(report: RevenueReport, groupBy: GroupBy): string {
  const columns = columnsOf(report);
  const lines = [...report.rows, report.total].map((row) => [cell(rowLabel(row, groupBy)), ...columns.map(({ key }) => row[key])]);
  return [[GROUPS[groupBy], ...columns.map(({ label }) => label)], ...lines].map((line) => line.join("\t")).join("\r\n");
}

/** Tên bắt đầu bằng `=` `+` `-` `@` bị Excel chạy như công thức, thêm dấu nháy để nó chỉ là chữ. */
const cell = (text: string) => text.replace(/[\s"]+/g, " ").trim().replace(/^(?=[=+\-@])/, "'");

/** UTF-16 có đánh dấu ở đầu: kiểu duy nhất Excel mở ra vừa đúng dấu tiếng Việt vừa tách đúng cột theo dấu Tab. */
export const toExcelBlob = (text: string) => new Blob([Uint16Array.from({ length: text.length + 1 }, (_, i) => (i === 0 ? 0xfeff : text.charCodeAt(i - 1)))], { type: "text/csv;charset=utf-16le" });
