import { describe, expect, it } from "vitest";

import type { RevenueReport, RevenueRow } from "@/lib/api-types";

import { columnsOf, rowLabel, toExcelBlob, toTabbedText } from "./report-table";

const row = (patch: Partial<RevenueRow>): RevenueRow => ({
  key: "1",
  name: null,
  orders: 2,
  quantity: 10,
  goodsAmount: 10000,
  discount: 1000,
  returned: 1800,
  netRevenue: 7200,
  previousNetRevenue: 6000,
  netBeforeTax: 6667,
  cost: 2400,
  profit: 4267,
  itemsWithoutCost: 0,
  ...patch,
});
const report = (rows: RevenueRow[], total: Partial<RevenueRow> = {}): RevenueReport => ({ rows, total: row({ key: null, ...total }) });

describe("rowLabel", () => {
  it.each([
    ["day", { key: "2026-12-05" }, "05/12/2026"],
    ["month", { key: "2026-12" }, "12/2026"],
    ["week", { key: "2026-W05" }, "Tuần 5/2026"],
    ["quarter", { key: "2026-Q4" }, "Q4/2026"],
    ["brand", { key: "0", name: null }, "Không có thương hiệu"],
    ["payment", { key: "COD" }, "Thu khi giao hàng"],
    ["payment", { key: "ZALOPAY" }, "ZALOPAY"],
    ["product", { key: "15", name: "Điện trở 10k" }, "Điện trở 10k"],
    ["category", { key: "3", name: null }, "3"],
    ["day", { key: null }, "Tổng cộng"],
  ] as const)("reads a %s row", (groupBy, patch, expected) => {
    expect(rowLabel(row(patch), groupBy)).toBe(expected);
  });
});

describe("columnsOf", () => {
  it("drops cost and profit when the backend hides them", () => {
    expect(columnsOf(report([], { cost: null, profit: null })).map((c) => c.key)).not.toContain("profit");
    expect(columnsOf(report([])).map((c) => c.key).slice(-2)).toEqual(["cost", "profit"]);
  });
});

describe("toTabbedText", () => {
  it("keeps numbers plain and ends with the total", () => {
    const lines = toTabbedText(report([row({ key: "2026-12-05" })]), "day").split("\r\n");
    expect(lines[0].split("\t").slice(0, 3)).toEqual(["Ngày", "Số đơn", "Số lượng"]);
    expect(lines[1]).toBe("05/12/2026\t2\t10\t10000\t1000\t1800\t7200\t6000\t6667\t2400\t4267");
    expect(lines[2].startsWith("Tổng cộng\t")).toBe(true);
  });
  it("never lets a product name break the columns or run as a formula", () => {
    const lines = toTabbedText(report([row({ name: "=1+1\tDây \"đen\"\n" })]), "product").split("\r\n");
    expect(lines).toHaveLength(3);
    expect(lines[1].split("\t")[0]).toBe("'=1+1 Dây đen");
  });
});

describe("toExcelBlob", () => {
  it("starts with the UTF-16 mark and keeps Vietnamese", async () => {
    const bytes = await toExcelBlob("Đơn").arrayBuffer();
    expect([...new Uint8Array(bytes).slice(0, 2)]).toEqual([0xff, 0xfe]);
    expect(new TextDecoder("utf-16le").decode(bytes)).toBe("Đơn");
  });
});
