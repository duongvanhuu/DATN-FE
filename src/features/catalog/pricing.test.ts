import { describe, expect, it } from "vitest";

import { priceSteps, unitPriceFor } from "./pricing";

const tiers = [
  { minQuantity: 100, unitPrice: 150 },
  { minQuantity: 1000, unitPrice: 90 },
];

describe("unitPriceFor", () => {
  it.each([
    [1, 200],
    [99, 200],
    [100, 150],
    [999, 150],
    [1000, 90],
  ])("mua %i con thì %i đồng một con", (quantity, expected) => {
    expect(unitPriceFor(quantity, 200, tiers)).toBe(expected);
  });

  it("không có giá sỉ thì luôn là giá lẻ", () => {
    expect(unitPriceFor(5000, 200, [])).toBe(200);
  });
});

describe("priceSteps", () => {
  it("mốc trước dừng ngay dưới mốc sau, mốc cuối không có điểm dừng", () => {
    expect(priceSteps(200, tiers, 10)).toEqual([
      { from: 10, to: 99, unitPrice: 200 },
      { from: 100, to: 999, unitPrice: 150 },
      { from: 1000, to: null, unitPrice: 90 },
    ]);
  });

  it("không có giá sỉ thì chỉ có một mốc", () => {
    expect(priceSteps(200, [], 1)).toEqual([{ from: 1, to: null, unitPrice: 200 }]);
  });
});
