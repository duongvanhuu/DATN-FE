import type { BomLine } from "@/lib/api-types";
import { formatFileSize } from "@/lib/files";

import { needsFixing } from "./cart";

const MAX_BYTES = 4 * 1024 * 1024;
/** Nhiều món hơn thì backend từ chối cả danh sách, không cho vào giỏ được món nào. */
export const MAX_CART_ITEMS = 100;

/** Trả lời báo nếu file chắc chắn bị backend từ chối, `null` là gửi được. */
export function checkBomFile(files: File[]): string | null {
  if (files.length !== 1) return "Mỗi lần chỉ tải một file.";
  const [file] = files;
  if (!/\.(xlsx|csv)$/i.test(file.name)) return "Chọn file .xlsx hoặc .csv. File .xls cũ thì mở bằng Excel rồi lưu lại thành .xlsx.";
  if (file.size === 0) return "File này trống.";
  if (file.size > MAX_BYTES) return `File nặng ${formatFileSize(file.size)}, tối đa 4MB.`;
  return null;
}

/** File mẫu cho người chưa có sẵn danh sách. Dấu chấm phẩy vì Excel tiếng Việt tách cột theo dấu này. */
export const SAMPLE_BOM = ["Mã linh kiện;Mô tả;Số lượng;Vị trí", "NE555P;IC định thời DIP-8;2;U1, U2", ";Điện trở 10k 1/4W;10;R1-R10", ";Tụ hoá 100uF 25V;5;C1-C5"].join("\r\n");

/** `GONE` là món đã ghép vừa ngừng bán. */
export type LineStatus = BomLine["matchStatus"] | "GONE";

/** `matchStatus` là lúc ghép. Từ đó tới giờ món có thể đã bị gỡ khỏi web (`match` rỗng) hoặc ngừng bán. */
export function statusOf({ match, matchStatus }: BomLine): LineStatus {
  if (!match) return "NONE";
  return match.issues.some((issue) => issue.code === "DISCONTINUED") ? "GONE" : matchStatus;
}

/** Dòng chưa có món nào mua được, khách phải chọn món khác. */
export const needsPick = (status: LineStatus) => status === "NONE" || status === "GONE";

function urgency(line: BomLine) {
  const status = statusOf(line);
  // Gần giống đứng trước cả chưa thấy: bỏ sót thì khách nhận nhầm món, còn chưa thấy thì chỉ là không vào giỏ
  if (status === "PARTIAL") return 0;
  if (needsPick(status)) return 1;
  return line.match && needsFixing(line.match) ? 2 : 3;
}

/** Thứ tự hiện các dòng: cần xem lại đứng trước, còn lại theo thứ tự trong file. */
export const reviewOrder = (lines: BomLine[]): number[] => [...lines].sort((a, b) => urgency(a) - urgency(b) || a.lineNo - b.lineNo).map((line) => line.lineNo);

/** Số món khác nhau sẽ vào giỏ. Hai dòng cùng một món chỉ tính một. */
export const countItems = (lines: BomLine[]) => new Set(lines.flatMap(({ match }) => (match ? [match.variantId] : []))).size;
