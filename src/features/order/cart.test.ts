import { describe, expect, it } from "vitest";

import type { CartLine } from "@/lib/api-types";

import { linesToOrder, maxQuantity, savedOnLines, upsellFor } from "./cart";

const line = (patch: Partial<CartLine> = {}): CartLine => ({
  variantId: 1,
  productSlug: "hc-sr04",
  name: "HC-SR04",
  variantName: null,
  sku: "HC-SR04",
  imageUrl: null,
  unit: "cái",
  quantity: 8,
  isSelected: true,
  listPrice: 24500,
  unitPrice: 24500,
  lineTotal: 196000,
  available: 214,
  minOrderQty: 1,
  orderMultiple: 1,
  nextTier: { minQuantity: 10, unitPrice: 21500 },
  issues: [],
  ...patch,
});
const soldOut = { code: "OUT_OF_STOCK" as const, message: "Hết hàng", suggestedQuantity: null };

describe("upsellFor", () => {
  it("tells how much more the next tier costs", () => {
    expect(upsellFor(line())).toEqual({ quantity: 10, unitPrice: 21500, extraCost: 19000 });
  });

  it("is negative when buying more is cheaper", () => {
    expect(upsellFor(line({ quantity: 9, lineTotal: 220500 }))?.extraCost).toBe(-5500);
  });

  it.each([
    ["too far from the next tier", { quantity: 4 }],
    ["not enough stock", { available: 9 }],
    ["already at the best price", { nextTier: null }],
    ["sold out", { issues: [soldOut] }],
  ])("stays quiet when %s", (_why, patch) => {
    expect(upsellFor(line(patch))).toBeNull();
  });
});

it("leaves sold out lines out of the order even when they are still selected", () => {
  const lines = [line(), line({ variantId: 2, issues: [soldOut] }), line({ variantId: 3, isSelected: false })];
  expect(linesToOrder(lines).map((l) => l.variantId)).toEqual([1]);
});

it("rounds the stock down to a sellable quantity", () => {
  expect(maxQuantity(line({ available: 95, orderMultiple: 10 }))).toBe(90);
});

it("adds up the savings against the list price", () => {
  expect(savedOnLines([line({ quantity: 10, listPrice: 200, lineTotal: 1500 }), line({ quantity: 1, listPrice: 100, lineTotal: 100 })])).toBe(500);
});
