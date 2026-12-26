import { describe, expect, it } from "vitest";

import type { BomLine, CartLine } from "@/lib/api-types";

import { checkBomFile, countItems, reviewOrder, statusOf } from "./bom";

const item: CartLine = {
  variantId: 1,
  productSlug: "ne555",
  name: "NE555",
  variantName: null,
  sku: "NE555P",
  imageUrl: null,
  unit: "cái",
  quantity: 2,
  isSelected: true,
  listPrice: 3900,
  unitPrice: 3900,
  lineTotal: 7800,
  available: 100,
  minOrderQty: 1,
  orderMultiple: 1,
  nextTier: null,
  issues: [],
};
const line = (lineNo: number, matchStatus: BomLine["matchStatus"], match: CartLine | null = matchStatus === "NONE" ? null : item): BomLine => ({
  lineNo,
  rawCode: null,
  rawText: null,
  designators: null,
  quantity: 2,
  matchStatus,
  match,
  candidates: [],
});

describe("reviewOrder", () => {
  it("puts lines that need a look first and keeps the file order inside each group", () => {
    const soldOut = { ...item, issues: [{ code: "OUT_OF_STOCK" as const, message: "Hết hàng", suggestedQuantity: null }] };
    expect(reviewOrder([line(1, "EXACT"), line(2, "NONE"), line(3, "EXACT", soldOut), line(4, "PARTIAL"), line(5, "MANUAL"), line(6, "PARTIAL")])).toEqual([4, 6, 2, 3, 1, 5]);
  });
});

it("treats a line as empty when its product is no longer on the site", () => {
  expect(statusOf(line(1, "EXACT", null))).toBe("NONE");
});

it("does not call a line an exact match once its product stops selling, and asks for another one", () => {
  const gone = { ...item, issues: [{ code: "DISCONTINUED" as const, message: "Sản phẩm đã ngừng bán", suggestedQuantity: null }] };
  expect(statusOf(line(1, "EXACT", gone))).toBe("GONE");
  expect(reviewOrder([line(1, "EXACT"), line(2, "MANUAL", gone), line(3, "PARTIAL")])).toEqual([3, 2, 1]);
});

it("counts a product asked for on two lines once, and skips lines with nothing to buy", () => {
  expect(countItems([line(1, "EXACT"), line(2, "MANUAL"), line(3, "EXACT", { ...item, variantId: 2 }), line(4, "NONE")])).toBe(2);
});

describe("checkBomFile", () => {
  it.each(["mach.xlsx", "MACH.CSV"])("accepts %s", (name) => {
    expect(checkBomFile([new File(["x"], name)])).toBeNull();
  });

  it.each([
    ["an old Excel file", [new File(["x"], "mach.xls")]],
    ["an empty file", [new File([], "mach.csv")]],
    ["two files at once", [new File(["x"], "a.csv"), new File(["x"], "b.csv")]],
    ["a file over 4MB", [new File([new Uint8Array(4 * 1024 * 1024 + 1)], "a.csv")]],
  ])("refuses %s", (_what, files) => {
    expect(checkBomFile(files)).not.toBeNull();
  });
});
