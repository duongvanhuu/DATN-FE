import { networkError, unwrap } from "./api-client";

/** Dùng làm `bodySerializer` khi gửi kèm file. Trường để trống thì bỏ, mảng thì gửi nhiều lần cùng tên. */
export function toFormData(body: Record<string, string | number | Blob | Blob[] | null | undefined>) {
  const form = new FormData();
  for (const [name, value] of Object.entries(body)) {
    if (value === null || value === undefined) continue;
    for (const item of Array.isArray(value) ? value : [value]) form.append(name, item instanceof Blob ? item : String(item));
  }
  return form;
}

/**
 * Tải một file từ backend về máy.
 *
 *   await saveFile(api.GET("/admin/products/export", { parseAs: "blob" }), "san-pham.xlsx");
 *
 * Không dùng link thường: backend từ chối thì trình duyệt mở ra một trang JSON, còn ở đây ném ApiError để hiện lời báo.
 */
export async function saveFile(call: Promise<{ data?: Blob; error?: unknown; response: Response }>, fallbackName: string) {
  const { data, error, response } = await call.catch(() => {
    throw networkError(0);
  });
  if (!data) {
    await unwrap(Promise.resolve({ error, response }));
    return;
  }
  saveBlob(data, fileNameOf(response.headers.get("Content-Disposition")) ?? fallbackName);
}

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

/** Lấy tên file backend đặt: `attachment; filename*=UTF-8''san-pham%20loi.xlsx`. */
export function fileNameOf(header: string | null): string | null {
  const encoded = /filename\*=UTF-8''([^;]+)/i.exec(header ?? "")?.[1];
  if (encoded) return decodeURIComponent(encoded);
  return /filename="([^"]+)"/i.exec(header ?? "")?.[1] ?? null;
}

/** 7549747 → "7,2MB", 16031 → "16KB" */
export const formatFileSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)}KB` : `${(bytes / 1024 / 1024).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}MB`;
