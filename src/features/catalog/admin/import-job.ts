import type { ImportJob, ImportRow } from "@/lib/api-types";
import { formatFileSize } from "@/lib/files";

export type ImportMode = ImportJob["mode"];

export const IMPORT_MODE: Record<ImportMode, string> = { CREATE_ONLY: "Chỉ thêm mới", UPSERT: "Thêm mới và cập nhật" };

export const IMPORT_STATUS: Record<ImportJob["status"], string> = {
  UPLOADED: "Đang chờ",
  VALIDATING: "Đang kiểm tra",
  VALIDATED: "Chờ xác nhận",
  IMPORTING: "Đang nhập",
  COMPLETED: "Đã nhập",
  FAILED: "Không dùng được",
  CANCELLED: "Đã huỷ",
};

/** Việc đang chạy ở backend, trang phải hỏi lại mỗi giây. */
export const isRunning = ({ status }: Pick<ImportJob, "status">) => status === "UPLOADED" || status === "VALIDATING" || status === "IMPORTING";

/** Backend đếm theo dòng, tức là theo SKU, không phải theo sản phẩm. */
export const unchangedRows = ({ totalRows, errorRows, createdCount, updatedCount }: Pick<ImportJob, "totalRows" | "errorRows" | "createdCount" | "updatedCount">) => totalRows - errorRows - createdCount - updatedCount;

/** `SKIP` có hai nghĩa: giống hệt trên web, hoặc đã có mà người dùng chọn chỉ thêm mới. */
export function rowResult({ action, status }: ImportRow, mode: ImportMode): string {
  if (status === "INVALID" || status === "FAILED") return "Lỗi";
  if (action === "CREATE") return "Thêm mới";
  if (action === "UPDATE") return "Cập nhật";
  return mode === "UPSERT" ? "Không đổi" : "Đã có, bỏ qua";
}

const MAX_BYTES = 5 * 1024 * 1024;

/** Trả lời báo nếu file chắc chắn bị backend từ chối, `null` là gửi được. */
export function checkExcelFile(files: File[]): string | null {
  if (files.length !== 1) return "Mỗi lần chỉ nhập một file.";
  const [file] = files;
  if (!file.name.toLowerCase().endsWith(".xlsx")) return "Chọn file Excel dạng .xlsx, không đặt mật khẩu.";
  if (file.size === 0) return "File này trống.";
  if (file.size > MAX_BYTES) return `File nặng ${formatFileSize(file.size)}, tối đa 5MB. Hãy chia làm nhiều file.`;
  return null;
}
