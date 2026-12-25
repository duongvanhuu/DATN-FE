import { ApiError } from "./api-client";

/** Backend báo 404 thì trả null, để trang tự gọi notFound(). Lỗi khác vẫn ném ra. */
export async function nullIfNotFound<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
