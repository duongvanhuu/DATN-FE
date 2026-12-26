import { describe, expect, it } from "vitest";

import { nextCheaperStep, priceSteps, unitPriceFor } from "./pricing";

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

describe("nextCheaperStep", () => {
  const single = { minOrderQty: 1, orderMultiple: 1 };

  it("chỉ mốc kế tiếp và số tiền trả thêm", () => {
    expect(nextCheaperStep(10, 200, tiers, single, 5000)).toEqual({ quantity: 100, unitPrice: 150, extraCost: 13_000 });
    expect(nextCheaperStep(100, 200, tiers, single, 5000)).toEqual({ quantity: 1000, unitPrice: 90, extraCost: 75_000 });
  });

  it("sát mốc thì mua thêm mà tổng tiền lại ít đi", () => {
    expect(nextCheaperStep(90, 200, tiers, single, 5000)?.extraCost).toBe(-3000);
  });

  it("làm tròn lên cho đúng bội số bán ra, và tính giá ở số đã làm tròn", () => {
    expect(nextCheaperStep(30, 200, tiers, { minOrderQty: 30, orderMultiple: 30 }, 5000)).toEqual({ quantity: 120, unitPrice: 150, extraCost: 12_000 });
    expect(nextCheaperStep(600, 200, tiers, { minOrderQty: 600, orderMultiple: 600 }, 5000)?.quantity).toBe(1200);
  });

  it.each([
    ["đang ở mốc rẻ nhất", 1000, 5000],
    ["kho không đủ cho mốc kế tiếp", 10, 99],
  ])("không mời khi %s", (_, quantity, available) => {
    expect(nextCheaperStep(quantity, 200, tiers, single, available)).toBeNull();
  });

  it("hàng không có giá sỉ thì không mời", () => {
    expect(nextCheaperStep(1, 200, [], single, 5000)).toBeNull();
  });
});
