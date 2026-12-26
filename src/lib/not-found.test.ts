import { describe, expect, it } from "vitest";

import { ApiError } from "./api-client";
import { nullIfNotFound } from "./not-found";

const fail = (status: number) => () => Promise.reject(new ApiError(status, status === 404 ? "NOT_FOUND" : "VALIDATION_FAILED", "lỗi"));

describe("nullIfNotFound", () => {
  it("có thì trả nguyên kết quả", async () => {
    expect(await nullIfNotFound(async () => "món")).toBe("món");
  });

  it.each([404, 400])("backend báo %d thì coi là không có", async (status) => {
    expect(await nullIfNotFound(fail(status))).toBeNull();
  });

  it.each([401, 429, 500, 503])("%d là lỗi thật, không được báo là không có", async (status) => {
    await expect(nullIfNotFound(fail(status))).rejects.toThrow();
  });
});
