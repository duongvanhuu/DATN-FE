import { expect, it } from "vitest";

import { fileNameOf, formatFileSize, saveFile, toFormData } from "./files";

it("skips empty fields and repeats a name for each file", async () => {
  const form = toFormData({ mode: "UPSERT", warehouseId: undefined, note: null, page: 0, files: [new File(["a"], "a.jpg"), new File(["b"], "b.jpg")] });
  expect([...form.keys()]).toEqual(["mode", "page", "files", "files"]);
  expect(form.getAll("files").map((file) => (file instanceof File ? file.name : ""))).toEqual(["a.jpg", "b.jpg"]);
});

it("reads the name the server gave", () => {
  expect(fileNameOf("attachment; filename=\"=?UTF-8?Q?x?=\"; filename*=UTF-8''s%E1%BA%A3n-ph%E1%BA%A9m.xlsx")).toBe("sản-phẩm.xlsx");
  expect(fileNameOf('attachment; filename="loi.xlsx"')).toBe("loi.xlsx");
  expect(fileNameOf(null)).toBeNull();
});

it("throws the server's message instead of saving an error page", async () => {
  const error = { success: false, error: { code: "VALIDATION_FAILED", message: "Hơn 5.000 dòng, hãy chọn danh mục", fields: [], details: null }, traceId: "x" };
  await expect(saveFile(Promise.resolve({ error, response: new Response(null, { status: 400 }) }), "a.xlsx")).rejects.toMatchObject({ code: "VALIDATION_FAILED", message: "Hơn 5.000 dòng, hãy chọn danh mục" });
  await expect(saveFile(Promise.reject(new TypeError("Failed to fetch")), "a.xlsx")).rejects.toMatchObject({ code: "NETWORK_ERROR" });
});

it("writes sizes the way people read them", () => {
  expect([16031, 5 * 1024 * 1024, 7.25 * 1024 * 1024].map(formatFileSize)).toEqual(["16KB", "5MB", "7,3MB"]);
});
