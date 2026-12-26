import { expect, it } from "vitest";

import { isRefined, linkTo, loadFilter, toPriceRange, toProductQuery } from "./filter-params";

const read = (query: string) => loadFilter(new URLSearchParams(query));

it("chỉ gửi những mục khách đã chọn", () => {
  expect(toProductQuery(read(""), { category: "led" })).toEqual({ category: "led", sort: "bestselling", page: 1, size: 20 });
});

it("đọc đủ các mục lọc trên URL", () => {
  const filter = read("brand=arduino,espressif&spec=dong_chip:AVR&spec=cong_nap:USB-C&minPrice=50000&inStock=true&discounted=true&sort=-price&page=3");
  expect(toProductQuery(filter, {})).toEqual({
    brand: "arduino,espressif",
    spec: ["dong_chip:AVR", "cong_nap:USB-C"],
    minPrice: 50000,
    inStock: true,
    discounted: true,
    sort: "-price",
    page: 3,
    size: 20,
  });
});

it("nhóm hàng chọn ở bộ lọc không thay được danh mục đang xem", () => {
  expect(toProductQuery(read("category=led"), { q: "arduino" }).category).toBe("led");
  expect(toProductQuery(read("category=led"), { category: "board-mach" }).category).toBe("board-mach");
});

it("tìm theo từ khoá thì mặc định xếp theo độ khớp", () => {
  expect(toProductQuery(read(""), { q: "esp32" }).sort).toBe("relevance");
});

it("số trang gõ bậy không gửi xuống backend", () => {
  expect(toProductQuery(read("page=-5"), {}).page).toBe(1);
  expect(toProductQuery(read("page=abc"), {}).page).toBe(1);
});

it("chuyển trang không phải là lọc", () => {
  expect(isRefined(read("page=2"))).toBe(false);
  expect(isRefined(read("spec=dong_chip:AVR"))).toBe(true);
  expect(isRefined(read("discounted=true"))).toBe(true);
  expect(isRefined(read("category=led"))).toBe(true);
});

it("link chuyển trang giữ nguyên bộ lọc", () => {
  const filter = read("spec=dong_chip:AVR");
  expect(linkTo("/danh-muc/board-mach", { ...filter, page: 2 })).toBe("/danh-muc/board-mach?spec=dong_chip:AVR&page=2");
});

it("khoảng giá nhận cách viết quen tay của khách", () => {
  expect(toPriceRange("50.000đ", "120000")).toEqual({ minPrice: 50_000, maxPrice: 120_000 });
  expect(toPriceRange("50k", "120 K")).toEqual({ minPrice: 50_000, maxPrice: 120_000 });
});

it("khoảng giá bỏ trống một đầu thì không chặn đầu đó", () => {
  expect(toPriceRange("", "50000")).toEqual({ minPrice: null, maxPrice: 50_000 });
  expect(toPriceRange(" ", "")).toEqual({ minPrice: null, maxPrice: null });
});

it("khoảng giá gõ ngược thì đổi lại hai đầu", () => {
  expect(toPriceRange("200000", "80000")).toEqual({ minPrice: 80_000, maxPrice: 200_000 });
});
