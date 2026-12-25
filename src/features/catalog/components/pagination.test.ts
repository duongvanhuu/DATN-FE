import { expect, it } from "vitest";

import { pagesAround } from "./pagination";

it("ít trang thì hiện hết", () => {
  expect(pagesAround(1, 3)).toEqual([1, 2, 3]);
});

it("nhiều trang thì rút gọn hai bên trang đang xem", () => {
  expect(pagesAround(10, 20)).toEqual([1, null, 9, 10, 11, null, 20]);
});

it("chỉ thiếu một trang thì hiện luôn số đó thay cho dấu ba chấm", () => {
  expect(pagesAround(4, 20)).toEqual([1, 2, 3, 4, 5, null, 20]);
});
