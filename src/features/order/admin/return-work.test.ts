import { describe, expect, it } from "vitest";

import { countAll, expectAll, toReceipt } from "./return-work";

const item = { sku: "R10K", productName: "Điện trở 10K", variantName: null, imageUrl: null, receivedQuantity: 0, damagedQuantity: 0 };

describe("warehouse receipt", () => {
  it("starts with everything arriving in good condition", () => {
    const counted = expectAll({ items: [{ ...item, orderItemId: 7, quantity: 5 }] });
    expect(toReceipt(counted)).toEqual({ items: [{ orderItemId: 7, receivedQuantity: 5, damagedQuantity: 0 }] });
  });

  it("splits what was counted into good and damaged", () => {
    expect(toReceipt({ 7: { total: 4, damaged: 1 } })).toEqual({ items: [{ orderItemId: 7, receivedQuantity: 3, damagedQuantity: 1 }] });
  });

  it("knows when nothing arrived", () => {
    expect(countAll({ 7: { total: 0, damaged: 0 }, 8: { total: 0, damaged: 0 } })).toBe(0);
    expect(countAll({ 7: { total: 2, damaged: 2 } })).toBe(2);
  });
});
