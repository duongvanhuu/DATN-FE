import { describe, expect, it, vi } from "vitest";

import { ApiError, createApi } from "./api-client";
import { uploadFile } from "./upload";

const BASE = "http://test/api/v1";
const CLOUD = "https://api.cloudinary.com/v1_1/shop/image/upload";
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const photo = new File(["anh"], "2n2222.jpg", { type: "image/jpeg" });
const signed = json(201, {
  success: true,
  data: {
    uploadUrl: CLOUD,
    fields: { public_id: "products/abc", signature: "ky", api_key: "k" },
    publicUrl: "https://res.cloudinary.com/shop/image/upload/products/abc.jpg",
    expiresAt: "2026-12-25T04:00:00Z",
  },
  meta: null,
});

/** Backend giả cấp chữ ký, và nơi nhận file giả trả về `cloud`. */
function setup(sign: Response, cloud: () => Promise<Response>) {
  const asked: unknown[] = [];
  const api = createApi(BASE, async (input) => {
    asked.push(await (input as Request).json());
    return sign.clone();
  });
  const send = vi.fn<typeof fetch>(cloud);
  return { asked, send, upload: () => uploadFile(photo, "PRODUCT_IMAGE", { api, send }) };
}

const caught = (promise: Promise<unknown>) => promise.then(() => null, (e: unknown) => e as ApiError);

describe("uploadFile", () => {
  it("xin chữ ký, gửi file kèm đủ các trường đã ký, trả đường dẫn để lưu", async () => {
    const { asked, send, upload } = setup(signed, async () => json(200, {}));
    expect(await upload()).toBe("https://res.cloudinary.com/shop/image/upload/products/abc.jpg");
    expect(asked).toEqual([{ purpose: "PRODUCT_IMAGE", fileName: "2n2222.jpg", contentType: "image/jpeg", sizeBytes: 3 }]);

    const [url, init] = send.mock.calls[0];
    expect(url).toBe(CLOUD);
    const form = init?.body as FormData;
    expect([...form.keys()].sort()).toEqual(["api_key", "file", "public_id", "signature"]);
    expect(form.get("signature")).toBe("ky");
    expect((form.get("file") as File).name).toBe("2n2222.jpg");
  });

  it("backend từ chối thì giữ nguyên lỗi và không gửi file", async () => {
    const tooLarge = json(413, {
      success: false,
      error: { code: "FILE_TOO_LARGE", message: "Ảnh tối đa 5MB", fields: [], details: { maxBytes: 5242880 } },
      traceId: "t1",
    });
    const { send, upload } = setup(tooLarge, async () => json(200, {}));
    expect(await caught(upload())).toMatchObject({ code: "FILE_TOO_LARGE", details: { maxBytes: 5242880 } });
    expect(send).not.toHaveBeenCalled();
  });

  it("Cloudinary từ chối thì báo UPLOAD_FAILED, kèm lý do để người làm web đọc", async () => {
    const { upload } = setup(signed, async () => json(401, { error: { message: "Invalid Signature" } }));
    expect(await caught(upload())).toMatchObject({
      status: 401,
      code: "UPLOAD_FAILED",
      message: "Không tải được file lên, vui lòng thử lại",
      details: { reason: "Invalid Signature" },
    });
  });

  it("mất mạng giữa chừng thì báo NETWORK_ERROR", async () => {
    const { upload } = setup(signed, async () => Promise.reject(new TypeError("fetch failed")));
    expect(await caught(upload())).toMatchObject({ code: "NETWORK_ERROR" });
  });
});
