import { describe, expect, it } from "vitest";

import { ApiError } from "@/lib/api-client";

import { checkDraft, decodeItems, type Draft, encodeItems, fromApiError, type Line, parseCount, parsePasted, summarize, toInput } from "./stock-doc";

const line = (variantId: number, quantity: string, extra: Partial<Line> = {}): Line => ({
  variantId,
  sku: `SKU-${variantId}`,
  productName: "Điện trở",
  variantName: null,
  available: 0,
  binLocation: null,
  quantity,
  unitCost: "",
  systemQty: null,
  ...extra,
});

const draft = (type: Draft["type"], lines: Line[], extra: Partial<Draft> = {}): Draft => ({
  type,
  warehouseId: 1,
  toWarehouseId: 2,
  supplierId: 3,
  supplierInvoice: "HD-1",
  expectedAt: "",
  note: "",
  lines,
  ...extra,
});

describe("parseCount", () => {
  it("reads plain and grouped whole numbers", () => {
    expect(["0", "500", "1.000", "1,250,000", " 12 "].map(parseCount)).toEqual([0, 500, 1000, 1250000, 12]);
  });

  it("refuses to guess at anything else", () => {
    expect(["", "1,5", "45.5", "-3", "10k", "0.125", "1.00"].map(parseCount)).toEqual([null, null, null, null, null, null, null]);
  });
});

describe("toInput", () => {
  it("only sends the fields its type uses", () => {
    expect(toInput(draft("DISPOSAL", [line(7, "2", { unitCost: "500" })], { note: " Vỡ " }))).toEqual({
      type: "DISPOSAL",
      warehouseId: 1,
      toWarehouseId: null,
      supplierId: null,
      supplierInvoice: null,
      expectedAt: null,
      note: "Vỡ",
      items: [{ variantId: 7, quantity: 2, unitCost: null }],
    });
  });

  it("leaves uncounted goods out of a stocktake instead of sending zero", () => {
    expect(toInput(draft("STOCKTAKE", [line(1, ""), line(2, "0"), line(3, "40")])).items.map((i) => [i.variantId, i.quantity])).toEqual([
      [2, 0],
      [3, 40],
    ]);
  });
});

describe("checkDraft", () => {
  it("points at the exact cell that is wrong", () => {
    expect(checkDraft(draft("PURCHASE", [line(1, "", { unitCost: "0" }), line(2, "0", { unitCost: "" }), line(3, "5", { unitCost: "1,5" })], { supplierId: null }))).toEqual({
      supplierId: "Chọn nhà cung cấp",
      "1.quantity": "Nhập số lượng",
      "2.quantity": "Phải lớn hơn 0",
      "2.unitCost": "Nhập giá, hàng tặng thì ghi 0",
      "3.unitCost": "Phải là số nguyên",
    });
  });

  it("accepts a zero count but not an empty stocktake", () => {
    expect(checkDraft(draft("STOCKTAKE", [line(1, "0"), line(2, "")]))).toEqual({});
    expect(checkDraft(draft("STOCKTAKE", [line(2, "")]))).toHaveProperty("lines");
  });

  it("wants a reason before throwing goods away", () => {
    expect(checkDraft(draft("DISPOSAL", [line(1, "1")]))).toEqual({ note: expect.any(String) });
  });
});

it("finds the row from the position the backend reports", () => {
  const error = new ApiError(409, "OUT_OF_STOCK", "", [
    { field: "items[1].quantity", message: "chỉ lấy ra được 3 cái" },
    { field: "items[0].variantId", message: "Không có mặt hàng này" },
    { field: "toWarehouseId", message: "Kho nhận phải khác kho gửi" },
  ]);
  expect(fromApiError(error, [{ variantId: 9 }, { variantId: 4 }])).toEqual({
    "4.quantity": "chỉ lấy ra được 3 cái",
    "9.quantity": "Không có mặt hàng này",
    toWarehouseId: "Kho nhận phải khác kho gửi",
  });
});

it("adds up money and stocktake differences", () => {
  expect(summarize({ type: "PURCHASE", lines: [line(1, "1.000", { unitCost: "45" }), line(2, "", { unitCost: "9" })] })).toMatchObject({ pieces: 1000, amount: 45000 });
  const counted = [line(1, "5", { systemQty: 7 }), line(2, "7", { systemQty: 7 }), line(3, "9", { systemQty: 7 }), line(4, "9")];
  expect(summarize({ type: "STOCKTAKE", lines: counted })).toMatchObject({ missing: 1, extra: 1 });
});

describe("parsePasted", () => {
  it("reads rows copied from Excel or typed with spaces", () => {
    expect(parsePasted("R-10K\t1.000\t45\r\n\nC-104  500\n").rows).toEqual([
      { code: "R-10K", quantity: "1.000", unitCost: "45" },
      { code: "C-104", quantity: "500", unitCost: "" },
    ]);
  });

  it("explains every row it skips", () => {
    const { rows, problems } = parsePasted("SKU\tSố lượng\nR-10K\t5\nr-10k\t6\nC-104\t5\t4,5\n\t3");
    expect(rows).toHaveLength(1);
    expect(problems.map((p) => p.slice(0, 7))).toEqual(["Dòng 1:", "Dòng 3:", "Dòng 4:", "Dòng 5:"]);
  });
});

it("carries goods to a new document through the address", () => {
  const items = [
    { sku: "R-10K/1%", quantity: 400 },
    { sku: "C-104", quantity: 0 },
  ];
  expect(decodeItems(encodeItems(items))).toEqual(items);
  expect(decodeItems("")).toEqual([]);
});
