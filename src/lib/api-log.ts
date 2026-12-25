import type { Middleware } from "openapi-fetch";

/** Chỉ gắn khi dev, ở trình duyệt. Không in nội dung gửi đi: có mật khẩu, OTP. */
export function apiLog(): Middleware {
  const startedAt = new Map<string, number>();
  return {
    onRequest({ id }) {
      startedAt.set(id, performance.now());
    },
    async onResponse({ id, request, response, schemaPath }) {
      const ms = Math.round(performance.now() - (startedAt.get(id) ?? performance.now()));
      startedAt.delete(id);
      const line = `[api] ${request.method} ${schemaPath} ${response.status} ${ms}ms`;
      if (response.ok) {
        console.debug(line);
        return;
      }
      const body = await response.clone().json().catch(() => null);
      console.warn(line, body?.error?.code, body?.error?.fields ?? [], `traceId=${body?.traceId}`);
    },
  };
}
