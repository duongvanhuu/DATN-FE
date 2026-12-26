import { describe, expect, it } from "vitest";

import { biggestMoves, fromTo, percentText, quantityChange, trendRange } from "./trend-items";

const item = (quantity: number, previousQuantity: number) => ({
  productId: 1,
  name: "",
  quantity,
  previousQuantity,
  changePercent: previousQuantity ? ((quantity - previousQuantity) / previousQuantity) * 100 : null,
  weekly: [],
});

describe("trendRange", () => {
  it("looks at 7 days when the chosen period is shorter than a week", () => {
    expect(trendRange({ from: "2026-12-27", to: "2026-12-27" })).toEqual({ range: { from: "2026-12-21", to: "2026-12-27" }, isWidened: true });
    expect(trendRange({ from: "2027-01-01", to: "2027-01-06" }).range.from).toBe("2026-12-31");
  });
  it("keeps a period of a week or more", () => {
    const range = { from: "2026-12-21", to: "2026-12-27" };
    expect(trendRange(range)).toEqual({ range, isWidened: false });
  });
});

describe("how a product's change is written", () => {
  it("leads with the number of pieces", () => {
    expect(quantityChange(item(126, 28))).toBe("+98 cái");
    expect(quantityChange(item(38, 97))).toBe("−59 cái");
  });
  it("drops the percentage when the base is under 5, leaving from and to", () => {
    expect(percentText(item(115, 2))).toBeNull();
    expect(percentText(item(38, 0))).toBeNull();
    expect(fromTo(item(115, 2))).toBe("từ 2 lên 115 cái");
    expect(fromTo(item(1, 4))).toBe("từ 4 xuống 1 cái");
  });
  it("writes a percentage from 5 up", () => {
    expect(percentText(item(19, 5))).toBe("+280%");
    expect(percentText(item(38, 97))).toBe("−61%");
  });
});

it("lists the biggest moves in pieces first, whichever way they go", () => {
  const rising = [item(126, 28), item(79, 17), item(14, 2), item(196, 76)];
  expect(biggestMoves(rising, 3).map((each) => each.quantity - each.previousQuantity)).toEqual([120, 98, 62]);
  const falling = [item(1, 7), item(196, 434)];
  expect(biggestMoves(falling, 5).map((each) => each.quantity)).toEqual([196, 1]);
});
