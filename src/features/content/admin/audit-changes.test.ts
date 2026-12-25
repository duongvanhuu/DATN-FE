import { describe, expect, it } from "vitest";

import { describeChanges } from "./audit-changes";

describe("describeChanges", () => {
  it("shows only the fields that differ", () => {
    expect(describeChanges({ before: { fullName: "An", status: "ACTIVE" }, after: { fullName: "An", status: "LOCKED" } })).toEqual([
      { label: "Trạng thái", before: "Đang làm", after: "Đã khoá" },
    ]);
  });

  it("shows added and removed permissions instead of both full lists", () => {
    const log = { before: { permissions: ["order.read", "order.refund"] }, after: { permissions: ["order.read", "product.read"] } };
    expect(describeChanges(log, { "order.refund": "Hoàn tiền" })).toEqual([{ label: "Quyền", before: null, after: "thêm product.read; bỏ Hoàn tiền" }]);
  });

  it("puts the SKU next to each price change", () => {
    const tier = { customerGroupId: null, minQuantity: 10, price: 900 };
    expect(
      describeChanges({
        before: { variants: [{ sku: "R-1K", price: 1000, compareAtPrice: null, priceTiers: [] }] },
        after: { variants: [{ sku: "R-1K", price: 1200, compareAtPrice: null, priceTiers: [tier] }] },
      }),
    ).toEqual([
      { label: "Giá bán R-1K", before: "1.000", after: "1.200" },
      { label: "Giá theo số lượng R-1K", before: null, after: "từ 10: 900" },
    ]);
  });

  it("handles a record that only has one side", () => {
    expect(describeChanges({ before: { code: "THU-1" }, after: null })).toEqual([{ label: "Mã", before: "THU-1", after: null }]);
    expect(describeChanges({ before: null, after: null })).toEqual([]);
  });

  it("names settings and policy types in Vietnamese", () => {
    expect(describeChanges({ before: { "store.hotline": "0900000000" }, after: { "store.hotline": "0911222333" } })[0]?.label).toBe("Hotline");
    expect(describeChanges({ before: null, after: { type: "WARRANTY" } })).toEqual([{ label: "Loại", before: null, after: "Bảo hành" }]);
  });

  it("falls back to the raw key when there is no word for it", () => {
    expect(describeChanges({ before: { "x.y": "A" }, after: { "x.y": "B" } })).toEqual([{ label: "x.y", before: "A", after: "B" }]);
  });
});
