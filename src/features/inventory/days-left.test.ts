import { describe, expect, it } from "vitest";

import { daysLeft, describeDaysLeft } from "./days-left";

describe("daysLeft", () => {
  it("divides what can be sold by the daily pace of the last 30 days", () => {
    expect(daysLeft(10, 36)).toBeCloseTo(8.33, 2);
    expect(daysLeft(7162, 1378)).toBeCloseTo(155.92, 2);
  });
  it("has no answer when nothing is left or nothing was sold", () => {
    expect(daysLeft(0, 36)).toBeNull();
    expect(daysLeft(-2, 36)).toBeNull();
    expect(daysLeft(10, 0)).toBeNull();
  });
});

it("never rounds a few hours of stock down to zero days", () => {
  expect(describeDaysLeft(8.33)).toBe("đủ khoảng 8 ngày");
  expect(describeDaysLeft(0.4)).toBe("đủ chưa tới 1 ngày");
});
