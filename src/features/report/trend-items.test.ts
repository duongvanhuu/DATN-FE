import { describe, expect, it } from "vitest";

import { changeText, trendRange } from "./trend-items";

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

describe("changeText", () => {
  it("writes the two numbers instead of a percentage when the base is under 5", () => {
    expect(changeText(item(115, 2))).toBe("từ 2 lên 115");
    expect(changeText(item(38, 0))).toBe("từ 0 lên 38");
    expect(changeText(item(1, 4))).toBe("từ 4 xuống 1");
  });
  it("writes a percentage from 5 up", () => {
    expect(changeText(item(19, 5))).toBe("+280%");
    expect(changeText(item(38, 97))).toBe("−61%");
  });
});
