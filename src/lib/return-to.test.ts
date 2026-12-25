import { expect, it } from "vitest";

import { safeReturnTo, withReturnTo } from "./return-to";

it("đường dẫn trong web thì giữ nguyên", () => {
  expect(safeReturnTo("/gio-hang?buoc=2")).toBe("/gio-hang?buoc=2");
});

it.each(["https://trang-gia.example", "//trang-gia.example", "/\\trang-gia.example", "javascript:alert(1)", "", undefined])("%s thì về trang chủ", (value) => {
  expect(safeReturnTo(value)).toBe("/");
});

it("link sang trang đăng nhập giữ được cả tham số của trang cũ", () => {
  expect(withReturnTo("/dang-nhap", "/tim-kiem?q=led")).toBe("/dang-nhap?returnTo=%2Ftim-kiem%3Fq%3Dled");
  expect(withReturnTo("/dang-nhap", "/")).toBe("/dang-nhap");
});
