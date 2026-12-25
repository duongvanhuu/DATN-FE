import { api as defaultApi, ApiError, networkError, unwrap } from "./api-client";
import type { components } from "./api-types";

export type UploadPurpose = components["schemas"]["UploadSignatureRequest"]["purpose"];

/**
 * Tải file thẳng lên Cloudinary. Trả về đường dẫn để lưu vào sản phẩm, đánh giá hoặc ảnh đại diện.
 *
 *   const url = await uploadFile(input.files[0], "PRODUCT_IMAGE");
 *
 * File không đi qua backend: backend chỉ ký cho phép, chữ ký đi kèm file sang Cloudinary.
 */
export async function uploadFile(file: File, purpose: UploadPurpose, { api = defaultApi, send = fetch } = {}): Promise<string> {
  const { data } = await unwrap(
    api.POST("/uploads/signatures", {
      body: { purpose, fileName: file.name, contentType: file.type, sizeBytes: file.size },
    }),
  );

  const form = new FormData();
  for (const [name, value] of Object.entries(data.fields)) {
    form.append(name, value); // sửa hay bớt một trường là chữ ký không còn khớp
  }
  form.append("file", file);

  let response: Response;
  try {
    response = await send(data.uploadUrl, { method: "POST", body: form });
  } catch {
    throw networkError(0);
  }
  if (!response.ok) {
    throw new ApiError(response.status, "UPLOAD_FAILED", "Không tải được file lên, vui lòng thử lại", [], { reason: await reasonOf(response) });
  }
  return data.publicUrl;
}

/** Cloudinary báo lỗi bằng khung riêng: { error: { message } }. */
async function reasonOf(response: Response): Promise<string | null> {
  try {
    return (await response.json()).error.message;
  } catch {
    return null;
  }
}
