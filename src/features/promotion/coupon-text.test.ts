import { describe, expect, it } from "vitest";

import { conditionText, discountText } from "./coupon-text";

describe("discountText", () => {
  it("names the cap of a percentage", () => {
    expect(discountText({ discountType: "PERCENT", discountValue: 10, maxDiscount: 50000 })).toBe("Giảm 10%, nhiều nhất 50.000đ");
    expect(discountText({ discountType: "PERCENT", discountValue: 10, maxDiscount: null })).toBe("Giảm 10%");
  });

  it("reads a fixed amount as money", () => {
    expect(discountText({ discountType: "FIXED", discountValue: 20000, maxDiscount: null })).toBe("Giảm 20.000đ");
  });

  it("never shows the zero that free shipping carries", () => {
    expect(discountText({ discountType: "FREE_SHIPPING", discountValue: 0, maxDiscount: 30000 })).toBe("Miễn phí giao hàng, nhiều nhất 30.000đ");
  });
});

describe("conditionText", () => {
  it("joins the conditions and starts with a capital", () => {
    expect(conditionText({ minOrderAmount: 200000, firstOrderOnly: false, appliesTo: "Điện trở, Tụ điện" })).toBe("Đơn từ 200.000đ, chỉ cho Điện trở, Tụ điện");
    expect(conditionText({ minOrderAmount: 0, firstOrderOnly: true, appliesTo: null })).toBe("Đơn đầu tiên");
  });

  it("is empty when anyone can use the code", () => {
    expect(conditionText({ minOrderAmount: 0, firstOrderOnly: false, appliesTo: null })).toBe("");
  });
});
