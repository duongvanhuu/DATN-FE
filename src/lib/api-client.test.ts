import { describe, expect, expectTypeOf, it, vi } from "vitest";

import { ApiError, createApi, unwrap, withRefresh } from "./api-client";

const BASE = "http://test/api/v1";
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const ok = (data: unknown, meta: unknown = null) => json(200, { success: true, data, meta });
const fail = (status: number, code: string, extra = {}) =>
  json(status, { success: false, error: { code, message: "Lỗi", fields: [], details: null, ...extra }, traceId: "t1" });

/** Backend giả: `loggedIn` đổi thành true sau khi refresh thành công. */
function backend(refresh: () => Response | Promise<Response>) {
  let loggedIn = false;
  const calls: string[] = [];
  const bodies: string[] = [];
  const fetcher = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    const path = request.url.replace(BASE, "");
    calls.push(`${request.method} ${path}`);
    if (path === "/auth/refresh") {
      await new Promise((resolve) => setTimeout(resolve, 5));
      const response = await refresh();
      loggedIn = response.ok;
      return response;
    }
    bodies.push(await request.text());
    return loggedIn ? ok({ path }) : fail(401, "UNAUTHENTICATED");
  }) as unknown as typeof fetch;
  return { api: createApi(BASE, withRefresh(BASE, fetcher)), calls, bodies };
}

const caught = (promise: Promise<unknown>) => promise.then(() => null, (e: unknown) => e as ApiError);

describe("unwrap", () => {
  it("bỏ khung, trả data và meta", async () => {
    const api = createApi(BASE, async () => ok([{ id: 15 }], { page: 1, size: 24, totalItems: 1, totalPages: 1 }));
    const { data, meta } = await unwrap(api.GET("/products"));
    expect(data[0].id).toBe(15);
    expect(meta.totalPages).toBe(1);
  });

  it("API không phân trang vẫn có kiểu của data, còn meta là null", async () => {
    const api = createApi(BASE, async () => ok({ name: "Shop" }));
    const { data, meta } = await unwrap(api.GET("/store"));
    expectTypeOf(data.name).toEqualTypeOf<string>();
    expectTypeOf(meta).toEqualTypeOf<null>();
    expect(data.name).toBe("Shop");
  });

  it("lỗi thì ném ApiError có đủ thông tin", async () => {
    const api = createApi(BASE, async () => fail(409, "OUT_OF_STOCK", { details: { available: 40 } }));
    const error = await caught(unwrap(api.GET("/store")));
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 409, code: "OUT_OF_STOCK", details: { available: 40 }, traceId: "t1" });
  });

  it.each([
    ["mất mạng", async () => Promise.reject(new TypeError("fetch failed"))],
    ["Next.js không gọi được backend", async () => new Response("Internal Server Error", { status: 500 })],
    ["trang HTML thay vì JSON", async () => new Response("<html></html>", { status: 200 })],
    ["JSON không theo khung", async () => json(200, { hello: 1 })],
    ["nội dung rỗng", async () => new Response(null, { status: 502 })],
  ])("%s thì là NETWORK_ERROR", async (_, fetcher) => {
    const error = await caught(unwrap(createApi(BASE, fetcher).GET("/store")));
    expect(error).toMatchObject({ code: "NETWORK_ERROR", message: "Không kết nối được máy chủ, vui lòng thử lại" });
  });
});

describe("tự refresh", () => {
  it("nhiều yêu cầu cùng gặp 401 thì chỉ refresh một lần", async () => {
    const { api, calls } = backend(() => ok({ sessionExpiresAt: "" }));
    await Promise.all([unwrap(api.GET("/me")), unwrap(api.GET("/cart")), unwrap(api.GET("/me/sessions"))]);
    expect(calls.filter((c) => c === "POST /auth/refresh")).toHaveLength(1);
    expect(calls).toHaveLength(3 + 1 + 3);
  });

  it("gọi lại với đúng nội dung ban đầu", async () => {
    const { api, bodies } = backend(() => ok({ sessionExpiresAt: "" }));
    await unwrap(api.POST("/cart/items", { body: { variantId: 15, quantity: 100 } }));
    expect(bodies).toEqual(['{"variantId":15,"quantity":100}', '{"variantId":15,"quantity":100}']);
  });

  it("refresh cũng 401 thì báo chưa đăng nhập, không lặp vô hạn", async () => {
    const { api, calls } = backend(() => fail(401, "UNAUTHENTICATED"));
    const errors = await Promise.all([caught(unwrap(api.GET("/me"))), caught(unwrap(api.GET("/cart")))]);
    expect(errors.map((e) => e?.code)).toEqual(["UNAUTHENTICATED", "UNAUTHENTICATED"]);
    expect(calls).toHaveLength(2 + 1 + 2);
  });

  it("phiên hết thật thì API ai cũng gọi được vẫn chạy, như khách vãng lai", async () => {
    let hasCookie = true;
    const fetcher = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const request = new Request(input, init);
      if (request.url.endsWith("/auth/refresh")) {
        hasCookie = false; // refresh thất bại thì backend xoá cookie
        return fail(401, "SESSION_REVOKED");
      }
      return hasCookie || request.method !== "GET" ? fail(401, "UNAUTHENTICATED") : ok([{ price: 1000 }]);
    }) as typeof fetch;
    const api = createApi(BASE, withRefresh(BASE, fetcher));
    const { data } = await unwrap(api.GET("/variants/offers", { params: { query: { ids: "1" } } }));
    expect(data[0].price).toBe(1000);
  });

  it("phiên hết thật thì không tự gửi lại lệnh ghi", async () => {
    const { api, calls } = backend(() => fail(401, "SESSION_REVOKED"));
    expect((await caught(unwrap(api.POST("/cart/items", { body: { variantId: 15, quantity: 1 } }))))?.code).toBe("SESSION_REVOKED");
    expect(calls).toEqual(["POST /cart/items", "POST /auth/refresh"]);
  });

  it("refresh gặp 503 thì không báo là bị đăng xuất", async () => {
    const { api } = backend(() => fail(503, "SERVICE_UNAVAILABLE"));
    expect((await caught(unwrap(api.GET("/me"))))?.code).toBe("SERVICE_UNAVAILABLE");
  });

  it("lần sau hết hạn thì refresh lại được", async () => {
    let refreshes = 0;
    const { api } = backend(() => (++refreshes === 1 ? fail(503, "SERVICE_UNAVAILABLE") : ok({ sessionExpiresAt: "" })));
    await caught(unwrap(api.GET("/me")));
    await unwrap(api.GET("/me"));
    expect(refreshes).toBe(2);
  });

  it.each(["SESSION_REVOKED", "INVALID_CREDENTIALS"])("%s thì không refresh", async (code) => {
    const fetcher = vi.fn(async () => fail(401, code));
    const api = createApi(BASE, withRefresh(BASE, fetcher));
    expect((await caught(unwrap(api.GET("/me"))))?.code).toBe(code);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
