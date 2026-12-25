import { expect, it } from "vitest";

import { isRefined, linkTo, loadFilter, toProductQuery } from "./filter-params";

const read = (query: string) => loadFilter(new URLSearchParams(query));

it("chỉ gửi những mục khách đã chọn", () => {
  expect(toProductQuery(read(""), { category: "led" })).toEqual({ category: "led", sort: "bestselling", page: 1, size: 20 });
});

it("đọc đủ các mục lọc trên URL", () => {
  const filter = read("brand=arduino,espressif&spec=dong_chip:AVR&spec=cong_nap:USB-C&minPrice=50000&inStock=true&sort=-price&page=3");
  expect(toProductQuery(filter, {})).toEqual({
    brand: "arduino,espressif",
    spec: ["dong_chip:AVR", "cong_nap:USB-C"],
    minPrice: 50000,
    inStock: true,
    sort: "-price",
    page: 3,
    size: 20,
  });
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
});

it("link chuyển trang giữ nguyên bộ lọc", () => {
  const filter = read("spec=dong_chip:AVR");
  expect(linkTo("/danh-muc/board-mach", { ...filter, page: 2 })).toBe("/danh-muc/board-mach?spec=dong_chip:AVR&page=2");
});
