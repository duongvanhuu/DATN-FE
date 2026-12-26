import { describe, expect, it } from "vitest";

import { ACTIONS, describeChanges } from "./audit-changes";

describe("describeChanges", () => {
  it("shows only the fields that differ", () => {
    expect(describeChanges({ before: { fullName: "An", status: "ACTIVE" }, after: { fullName: "An", status: "LOCKED" } })).toEqual([
      { label: "Trạng thái", before: "Đang hoạt động", after: "Đã khoá" },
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

  it("only tells which shipping rates were added or removed", () => {
    const rate = (provinceId: number | null, fee: number) => ({ provinceId, maxWeightGram: 2000, fee, minDays: 1, maxDays: 2 });
    expect(describeChanges({ before: { rates: [rate(null, 30000), rate(1, 25000)] }, after: { rates: [rate(null, 30000), rate(1, 20000)] } }, { "tỉnh số 1": "Hà Nội" })).toEqual([
      { label: "Bảng phí", before: null, after: "thêm Hà Nội tới 2.000g 20.000đ (1–2 ngày); bỏ Hà Nội tới 2.000g 25.000đ (1–2 ngày)" },
    ]);
  });

  it("shows the invoice number and its date, not the hour", () => {
    expect(ACTIONS.INVOICE_ISSUED).toBe("Ghi số hoá đơn");
    expect(describeChanges({ before: null, after: { invoiceNo: "1C26TBV-15", issuedAt: "2026-12-25T17:00:00Z" } })).toEqual([
      { label: "Số hoá đơn", before: null, after: "1C26TBV-15" },
      { label: "Ngày hoá đơn", before: null, after: "26/12/2026" },
    ]);
  });

  it("labels the hidden question", () => {
    expect(ACTIONS.QUESTION_HIDDEN).toBe("Ẩn câu hỏi, trả lời");
    expect(describeChanges({ before: null, after: { content: "Mua ở shop khác rẻ hơn" } })).toEqual([{ label: "Nội dung", before: null, after: "Mua ở shop khác rẻ hơn" }]);
  });

  it("describes a confirmed payment in words", () => {
    expect(describeChanges({ before: { status: "PENDING" }, after: { status: "SUCCEEDED", amount: 225000 } })).toEqual([
      { label: "Trạng thái", before: "Đang chờ", after: "Đã nhận tiền" },
      { label: "Số tiền", before: null, after: "225.000đ" },
    ]);
  });

  it("calls a finished refund a refund, not a payment", () => {
    expect(describeChanges({ entityType: "REFUND", before: { status: "PENDING" }, after: { status: "SUCCEEDED" } })).toEqual([{ label: "Trạng thái", before: "Chờ chuyển khoản", after: "Đã hoàn" }]);
  });

  it("opens the coupon and shows only what was changed or filled in", () => {
    const coupon = { code: "TET", maxDiscount: 50000, isActive: true, usageLimit: null, categoryIds: [3] };
    expect(describeChanges({ before: { coupon }, after: { coupon: { ...coupon, isActive: false, categoryIds: [3, 4] } } })).toEqual([
      { label: "Đang bật", before: "có", after: "không" },
      { label: "Danh mục số", before: "3", after: "3, 4" },
    ]);
    expect(describeChanges({ before: null, after: { coupon: { ...coupon, categoryIds: [] } } })).toEqual([
      { label: "Mã", before: null, after: "TET" },
      { label: "Giảm nhiều nhất", before: null, after: "50.000đ" },
      { label: "Đang bật", before: null, after: "có" },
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
