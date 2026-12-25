import { describe, expect, it } from "vitest";

import { toValidQuantity } from "./quantity";

describe("toValidQuantity", () => {
  const byTen = { minOrderQty: 10, orderMultiple: 10 };

  it.each([
    [0, 10],
    [3, 10],
    [10, 10],
    [25, 30],
    [Number.NaN, 10],
  ])("bán theo bội số 10, gõ %d thì thành %i", (typed, expected) => {
    expect(toValidQuantity(typed, byTen)).toBe(expected);
  });

  it("bán lẻ từng món thì giữ nguyên số khách gõ", () => {
    expect(toValidQuantity(7, { minOrderQty: 1, orderMultiple: 1 })).toBe(7);
  });
});
