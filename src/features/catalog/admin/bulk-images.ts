import type { ImageMatch } from "@/lib/api-types";
import { formatFileSize } from "@/lib/files";

export const IMAGE_TYPES = "image/jpeg,image/png,image/webp";

const MAX_IMAGE = 5 * 1024 * 1024;
const MAX_FILES = 50;
/** Backend nhận tối đa 60MB một lần gửi, chừa lại một ít cho phần bao quanh file. */
const MAX_BATCH = 55 * 1024 * 1024;

export type BulkImage = {
  file: File;
  previewUrl: string;
  /** `null` là chưa hỏi, hoặc ảnh không gửi được nên khỏi hỏi */
  match: ImageMatch | null;
  /** `ready` chờ gửi, `failed` gửi rồi mà chưa gắn được, `refused` gửi cũng không được */
  state: "ready" | "sending" | "done" | "failed" | "refused";
  message: string | null;
};

/** Lý do ảnh chắc chắn bị backend từ chối, `null` là gửi được. */
export function imageProblem(file: File, takenNames: Set<string>): string | null {
  if (!IMAGE_TYPES.split(",").includes(file.type)) return "Chỉ nhận ảnh JPG, PNG, WebP";
  if (file.size > MAX_IMAGE) return `Ảnh nặng ${formatFileSize(file.size)}, tối đa 5MB`;
  // Backend trả kết quả theo tên file, hai ảnh trùng tên thì không biết kết quả của ảnh nào
  if (takenNames.has(file.name)) return "Trùng tên với ảnh khác đã chọn";
  return null;
}

/** Chia thành nhiều lượt gửi, giữ nguyên thứ tự. */
export function splitBatches<T extends { file: File }>(images: T[]): T[][] {
  const batches: T[][] = [];
  let bytes = 0;
  for (const image of images) {
    const last = batches.at(-1);
    if (!last || last.length >= MAX_FILES || bytes + image.file.size > MAX_BATCH) {
      batches.push([image]);
      bytes = image.file.size;
    } else {
      last.push(image);
      bytes += image.file.size;
    }
  }
  return batches;
}
