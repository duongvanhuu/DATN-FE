import { ApiError } from "./api-client";

/**
 * Backend báo 404 thì trả null, để trang tự gọi notFound(). Lỗi khác vẫn ném ra.
 * 400 cũng là không có: đường dẫn hỏng như `/san-pham/a%2Fb` thì backend từ chối trước khi kịp tìm.
 */
export async function nullIfNotFound<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
}
