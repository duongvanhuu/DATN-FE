import { describe, expect, it } from "vitest";

import type { OrderItem } from "@/lib/api-types";

import { estimateRefund } from "./returns";

const item = (patch: Partial<OrderItem>): OrderItem => ({
  id: 1,
  variantId: 1,
  productSlug: "2n2222",
  sku: "2N2222",
  productName: "Transistor 2N2222",
  variantName: null,
  imageUrl: null,
  unit: "Con",
  listPrice: 33_333,
  unitPrice: 33_333,
  quantity: 3,
  lineTotal: 99_999,
  allocatedDiscount: 6_667,
  vatPercent: 8,
  warrantyUntil: null,
  returnableQuantity: 3,
  canReview: false,
  ...patch,
});

const totals = { subtotal: 99_999, couponDiscount: 6_667, pointsDiscount: 0, shippingFee: 30_000, shippingDiscount: 10_000, grandTotal: 113_332, taxIncluded: 0 };

describe("estimateRefund", () => {
  // Cùng ví dụ với docs/luong/26 của backend
  it("splits the discount so that two returns add up to the whole line", () => {
    const first = estimateRefund({ items: [item({})], totals }, { 1: 2 }, "CHANGED_MIND");
    const second = estimateRefund({ items: [item({ returnableQuantity: 1 })], totals }, { 1: 1 }, "CHANGED_MIND");
    expect([first.total, second.total]).toEqual([62_222, 31_110]);
  });

  it("gives the delivery fee back only when everything returns because of the shop", () => {
    const items = [item({}), item({ id: 2, allocatedDiscount: 0, unitPrice: 5_000, quantity: 1, returnableQuantity: 1 })];
    expect(estimateRefund({ items, totals }, { 1: 3, 2: 1 }, "DEFECTIVE")).toEqual({ total: 93_332 + 5_000 + 20_000, delivery: 20_000, keepsDelivery: false });
    expect(estimateRefund({ items, totals }, { 1: 3 }, "DEFECTIVE")).toEqual({ total: 93_332, delivery: 0, keepsDelivery: false });
    expect(estimateRefund({ items, totals }, { 1: 3, 2: 1 }, "CHANGED_MIND")).toEqual({ total: 98_332, delivery: 0, keepsDelivery: true });
  });

  it("is zero before anything is chosen", () => {
    expect(estimateRefund({ items: [item({})], totals }, {}, null)).toEqual({ total: 0, delivery: 0, keepsDelivery: false });
  });
});
