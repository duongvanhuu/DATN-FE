import createClient from "openapi-fetch";

import { apiLog } from "./api-log";
import type { components, paths } from "./api-types";
import { BACKEND_URL } from "./backend-url";

/**
 * Cách duy nhất để gọi backend. Đường dẫn, tham số và kết quả đều có kiểu, sinh từ api/openapi.yaml.
 *
 *   const { data: store } = await unwrap(api.GET("/store"));
 *   const { data: products, meta } = await unwrap(api.GET("/products", { params: { query: { page: 2 } } }));
 *
 * Lỗi thì ném ApiError, rẽ nhánh theo `error.code`. Còn UNAUTHENTICATED sau khi đã tự refresh
 * nghĩa là khách chưa đăng nhập: trang nào bắt buộc đăng nhập thì tự chuyển về /dang-nhap.
 */
export function createApi(baseUrl: string, fetcher: typeof fetch = fetch) {
  return createClient<paths>({ baseUrl, fetch: fetcher });
}

const inBrowser = typeof window !== "undefined";

export const api = inBrowser
  ? createApi("/api/v1", withRefresh("/api/v1"))
  : createApi(BACKEND_URL);

if (inBrowser && process.env.NODE_ENV === "development") {
  api.use(apiLog());
}

export type ErrorCode = components["schemas"]["ErrorCode"];
type ApiErrorBody = components["schemas"]["ApiError"];

export class ApiError extends Error {
  constructor(
    readonly status: number,
    /**
     * NETWORK_ERROR: không gọi được backend, hoặc nhận về thứ không phải JSON theo khung.
     * UPLOAD_FAILED: backend đã cấp chữ ký nhưng Cloudinary không nhận file.
     */
    readonly code: ErrorCode | "NETWORK_ERROR" | "UPLOAD_FAILED",
    message: string,
    readonly fields: ApiErrorBody["fields"] = [],
    readonly details: ApiErrorBody["details"] = null,
    readonly traceId: string | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type Envelope = { success: true; data: unknown };
type Success<T> = Extract<T, Envelope>;

/** openapi-fetch bỏ trường luôn là null khỏi kiểu trả về, nên API không phân trang thì kiểu không có `meta`. */
type MetaOf<T> = T extends { meta: infer M } ? M : null;

/** Bỏ lớp khung, trả { data, meta }. Lỗi thì ném ApiError. */
export async function unwrap<T>(
  call: Promise<{ data?: T; error?: unknown; response: Response }>,
): Promise<{
  data: Success<T>["data"];
  meta: MetaOf<Success<T>>;
}> {
  let result;
  try {
    result = await call;
  } catch {
    throw networkError(0); // mất mạng, hoặc nội dung trả về không phải JSON
  }
  const body = (result.data ?? result.error) as (Envelope & { meta: unknown }) | components["schemas"]["ErrorResponse"] | undefined;
  if (typeof body !== "object" || body === null || !("success" in body)) {
    throw networkError(result.response.status);
  }
  if (body.success) {
    return body as { data: Success<T>["data"]; meta: MetaOf<Success<T>> };
  }
  const { code, message, fields, details } = body.error;
  throw new ApiError(result.response.status, code, message, fields, details, body.traceId);
}

export function networkError(status: number) {
  return new ApiError(status, "NETWORK_ERROR", "Không kết nối được máy chủ, vui lòng thử lại");
}

/**
 * Gặp 401 UNAUTHENTICATED thì refresh rồi gọi lại đúng một lần.
 * Nhiều yêu cầu cùng gặp 401 thì chỉ refresh một lần, các yêu cầu khác cùng chờ.
 */
export function withRefresh(baseUrl: string, fetcher: typeof fetch = fetch): typeof fetch {
  let refreshing: Promise<Response> | null = null;

  return async (input, init) => {
    const request = new Request(input, init);
    const retry = request.clone(); // nội dung của một Request chỉ đọc được một lần
    const response = await fetcher(request);
    if (response.status !== 401 || (await codeOf(response)) !== "UNAUTHENTICATED") {
      return response;
    }

    refreshing ??= fetcher(`${baseUrl}/auth/refresh`, { method: "POST" }).finally(() => {
      refreshing = null;
    });
    const refreshed = await refreshing;
    if (refreshed.ok) {
      return fetcher(retry);
    }
    if (refreshed.status === 401 && request.method === "GET") {
      // Backend đã xoá cookie, nên API ai cũng gọi được thì giờ chạy như khách vãng lai.
      // Lệnh ghi thì không tự gửi lại: đơn hàng của khách đã đăng nhập không được thành đơn vãng lai.
      const asGuest = await fetcher(retry);
      if (asGuest.ok) {
        return asGuest;
      }
    }
    // 401: phiên đã hết thật. Lỗi khác (503, mất mạng): trả lỗi đó, đừng làm khách tưởng bị đăng xuất.
    return refreshed.clone();
  };
}

async function codeOf(response: Response): Promise<string | undefined> {
  try {
    return (await response.clone().json()).error.code;
  } catch {
    return undefined;
  }
}
