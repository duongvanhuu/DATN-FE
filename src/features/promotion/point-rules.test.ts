import { expect, it } from "vitest";

import { earnText, signedPoints, spendText } from "./point-rules";

const rules = { earnAmount: 10_000, pointValue: 100, maxPercent: 50 };

it("explains how points are earned and spent", () => {
  expect(earnText(rules)).toBe("Cứ 10.000đ tiền hàng được 1 điểm, cộng khi đơn hoàn thành.");
  expect(spendText(rules)).toBe("1 điểm giảm 100đ, tối đa 50% tiền hàng của một đơn.");
});

it("says so when the store stopped giving or accepting points", () => {
  expect(earnText({ ...rules, earnAmount: null })).toContain("ngừng tích điểm");
  expect(spendText({ ...rules, maxPercent: 0 })).toContain("ngừng dùng điểm");
});

it("always shows the sign", () => {
  expect([signedPoints(1200), signedPoints(-500)]).toEqual(["+1.200", "−500"]);
});
