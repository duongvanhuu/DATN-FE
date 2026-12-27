import { describe, expect, it } from "vitest";

import type { DashboardSummary } from "@/lib/api-types";

import { bucket, bucketSpan, busiest, comparisonName, conclusion, hourCells, keyDay, movers, partialNote, percentChange, pointChange, pointInterval, previousRange } from "./series";

describe("pointInterval", () => {
  it.each([
    ["2026-12-27", "2026-12-27", "day"],
    ["2026-11-13", "2026-12-27", "day"],
    ["2026-11-12", "2026-12-27", "week"],
    ["2026-06-25", "2026-12-27", "week"],
    ["2026-06-24", "2026-12-27", "month"],
  ])("%s to %s is drawn by %s", (from, to, interval) => {
    expect(pointInterval({ from, to })).toBe(interval);
  });
});

it("reads the comparison days in Vietnam time, without the midnight that ends them", () => {
  expect(previousRange({ previousFrom: "2026-10-31T17:00:00Z", previousTo: "2026-11-26T19:33:00Z" })).toEqual({ from: "2026-11-01", to: "2026-11-27" });
  expect(previousRange({ previousFrom: "2026-10-31T17:00:00Z", previousTo: "2026-11-30T17:00:00Z" })).toEqual({ from: "2026-11-01", to: "2026-11-30" });
});

const row = (key: string, orders: number) => ({ key, orders, netRevenue: orders * 100, profit: null });

describe("bucket", () => {
  it("pairs the nth day of the comparison period with the nth day of this one and piles the rest on the last point", () => {
    const totals = bucket(["2026-02-01", "2026-02-02"], [row("2026-01-01", 1), row("2026-01-02", 2), row("2026-01-31", 4)], "day", "2026-01-01");
    expect(totals.map((t) => t.orders)).toEqual([1, 6]);
  });
  it("groups days into the weeks the chart starts with", () => {
    const totals = bucket(["2026-10-01", "2026-10-05"], [row("2026-10-04", 1), row("2026-10-05", 2), row("2026-10-09", 3)], "week", "2026-10-01");
    expect(totals.map((t) => [t.orders, t.netRevenue])).toEqual([
      [1, 100],
      [5, 500],
    ]);
  });
  it("pairs months by position", () => {
    const totals = bucket(["2026-01-01", "2026-02-01", "2026-03-01"], [row("2025-01", 1), row("2025-03", 3)], "month", "2025-01-01");
    expect(totals.map((t) => t.orders)).toEqual([1, 0, 3]);
  });
});

it("names what is being compared", () => {
  expect(comparisonName("thang-nay", "ky-truoc")).toBe("cùng những ngày tháng trước");
  expect(comparisonName("thang-nay", "nam-truoc")).toBe("cùng kỳ năm trước");
  expect(comparisonName(null, "ky-truoc")).toBe("kỳ trước");
});

const metric = (value: number, previous: number) => ({ value, previous, changePercent: previous > 0 ? Math.round(((value - previous) / previous) * 1000) / 10 : null });
const summary = (orders: [number, number], average: [number, number], profit?: [number, number]): DashboardSummary => ({
  netRevenue: metric(orders[0] * average[0], orders[1] * average[1]),
  deliveredOrders: metric(...orders),
  averageOrderValue: metric(...average),
  grossProfit: profit ? metric(...profit) : null,
  itemsWithoutCost: null,
  previousFrom: "",
  previousTo: "",
});

describe("conclusion", () => {
  const than = "tuần trước";
  it.each([
    ["more orders", summary([125, 100], [100, 100]), "Doanh thu tăng 25% so với tuần trước, chủ yếu do thêm 25 đơn."],
    ["bigger orders", summary([100, 100], [130, 100]), "Doanh thu tăng 30% so với tuần trước, chủ yếu do mỗi đơn lớn hơn 30đ."],
    ["both", summary([120, 100], [120, 100]), "Doanh thu tăng 44% so với tuần trước, do cả hai: thêm 20 đơn và mỗi đơn lớn hơn 20đ."],
    ["a smaller cause worth a third", summary([110, 100], [118, 100]), "Doanh thu tăng 29,8% so với tuần trước, do cả hai: thêm 10 đơn và mỗi đơn lớn hơn 18đ."],
    ["a smaller cause worth under a quarter", summary([105, 100], [130, 100]), "Doanh thu tăng 36,5% so với tuần trước, chủ yếu do mỗi đơn lớn hơn 30đ."],
    ["both causes of a fall", summary([90, 100], [70, 100]), "Doanh thu giảm 37% so với tuần trước, do cả hai: bớt 10 đơn và mỗi đơn nhỏ hơn 30đ."],
    ["against the other", summary([50, 100], [120, 100]), "Doanh thu giảm 40% so với tuần trước, chủ yếu do bớt 50 đơn, dù mỗi đơn lớn hơn 20đ."],
    ["unchanged", summary([10, 10], [100, 100]), "Doanh thu bằng tuần trước."],
    ["nothing before", summary([10, 0], [100, 0]), "Chưa có đơn nào ở tuần trước để so."],
    ["nothing now", summary([0, 10], [0, 100]), "Doanh thu giảm 100% so với tuần trước."],
  ])("explains revenue: %s", (_, data, expected) => {
    expect(conclusion("revenue", data, than)).toBe(expected);
  });
  it("speaks about the number that is open", () => {
    const data = summary([125, 100], [100, 100], [300, 200]);
    expect(conclusion("orders", data, than)).toBe("Số đơn đã giao tăng 25% (thêm 25 đơn) so với tuần trước.");
    expect(conclusion("average", data, than)).toBe("Trung bình một đơn bằng tuần trước.");
    expect(conclusion("profit", data, than)).toBe("Lãi gộp tăng 50% so với tuần trước, còn doanh thu tăng 25%.");
  });
});

it("has no percentage when there is nothing to compare with", () => {
  expect(percentChange(150, 100)).toBe(50);
  expect(percentChange(150, 0)).toBeNull();
});

it("finds the busiest weekday and hour separately", () => {
  const hours = [
    { weekday: 1, hour: 9, orders: 5 },
    { weekday: 7, hour: 9, orders: 2 },
    { weekday: 7, hour: 20, orders: 6 },
  ];
  expect(busiest(hours)).toEqual({ weekday: "Chủ nhật", weekdayOrders: 8, hour: 9, hourOrders: 7 });
  expect(busiest([])).toBeNull();
});

it("adds neighbouring hours into one cell without losing any order", () => {
  const hours = [
    { weekday: 1, hour: 19, orders: 2 },
    { weekday: 1, hour: 21, orders: 5 },
    { weekday: 1, hour: 23, orders: 1 },
    { weekday: 2, hour: 23, orders: 4 },
  ];
  expect([...hourCells(hours, 3)]).toEqual([
    ["1-18", 2],
    ["1-21", 6],
    ["2-21", 4],
  ]);
  expect(hourCells(hours, 1).get("1-21")).toBe(5);
});

describe("bucketSpan", () => {
  const range = { from: "2026-10-01", to: "2026-12-27" };
  const today = "2026-12-27";
  it("marks the first week of a quarter that only has its last 4 days", () => {
    expect(bucketSpan("2026-10-01", "week", range, today)).toEqual({ from: "2026-10-01", to: "2026-10-04", isPartial: true });
    expect(bucketSpan("2026-10-05", "week", range, today)).toEqual({ from: "2026-10-05", to: "2026-10-11", isPartial: false });
  });
  it("marks the month that is still running", () => {
    expect(bucketSpan("2026-12-01", "month", range, today)).toEqual({ from: "2026-12-01", to: "2026-12-27", isPartial: true });
    expect(bucketSpan("2026-11-01", "month", range, today).isPartial).toBe(false);
    expect(bucketSpan("2026-10-01", "quarter", range, today).isPartial).toBe(true);
  });
  it("treats a week ending today as unfinished, but not a month that ended in the past", () => {
    expect(bucketSpan("2026-12-21", "week", range, today).isPartial).toBe(true);
    expect(bucketSpan("2025-11-01", "month", { from: "2025-01-01", to: "2025-11-30" }, today).isPartial).toBe(false);
  });
});

it.each([
  ["2026-W40", "week", "2026-09-28"],
  ["2026-W01", "week", "2025-12-29"],
  ["2026-12", "month", "2026-12-01"],
  ["2026-Q4", "quarter", "2026-10-01"],
  ["2026", "year", "2026-01-01"],
] as const)("reads the report key %s", (key, unit, day) => {
  expect(keyDay(key, unit)).toBe(day);
});

it("says which days an unfinished column really holds", () => {
  expect(partialNote("2026-10-01", "week", { from: "2026-10-01", to: "2026-12-27" }, "2026-12-27")).toBe("Chưa trọn: 01/10/2026 – 04/10/2026");
  expect(partialNote("2026-11-01", "month", { from: "2026-10-01", to: "2026-12-27" }, "2026-12-27")).toBeUndefined();
});

describe("movers", () => {
  const row = (key: string, netRevenue: number, previousNetRevenue: number) => ({ key, netRevenue, previousNetRevenue });
  it("names the row that gained the most money and the one that lost the most", () => {
    const { up, down } = movers([row("a", 500, 100), row("b", 9_000, 8_000), row("c", 200, 900), row("d", 50, 60)]);
    expect(up?.key).toBe("b");
    expect(down?.key).toBe("c");
  });
  it("has no winner when nothing moved that way", () => {
    expect(movers([row("a", 500, 100), row("b", 70, 70)]).down).toBeNull();
    expect(movers([])).toEqual({ up: null, down: null });
  });
});

it("measures two rates in percentage points", () => {
  expect(pointChange(4.3, 5.5)).toBe(-1.2);
  expect(pointChange(5.5, 5.5)).toBe(0);
  expect(pointChange(null, 5.5)).toBeNull();
  expect(pointChange(4.3, null)).toBeNull();
});
