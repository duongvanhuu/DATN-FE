import { describe, expect, it } from "vitest";

import type { Coupon } from "@/lib/api-types";

import { couponSchema, couponState, type CouponValues, keepSeconds, toInput, toValues } from "./coupon-form-values";

const NOW = new Date("2026-12-26T03:00:00Z");
const COUPON: Coupon = {
  id: 7,
  usedCount: 2,
  code: "CHAO10K",
  name: "Chào khách mới",
  discountType: "FIXED",
  discountValue: 10000,
  maxDiscount: null,
  minOrderAmount: 100000,
  usageLimit: 1000,
  perUserLimit: 1,
  customerGroupId: null,
  firstOrderOnly: true,
  isPublic: true,
  isActive: true,
  startsAt: "2026-12-01T00:00:00.000Z",
  endsAt: "2026-12-31T16:59:00.000Z",
  categoryIds: [3],
  productIds: [12, 15],
};
const values = (patch: Partial<CouponValues>): CouponValues => ({ ...toValues(null, NOW), code: "TET2027", name: "Tết", discountValue: "10", ...patch });
const problems = (patch: Partial<CouponValues>) => {
  const { error } = couponSchema.safeParse(values(patch));
  return Object.fromEntries((error?.issues ?? []).map(({ path, message }) => [path.join("."), message]));
};

describe("couponSchema", () => {
  it("sends an unchanged coupon back exactly as it came", () => {
    expect(couponSchema.parse(toValues(COUPON, NOW))).toEqual(toInput(COUPON));
  });

  it("keeps the seconds of a time nobody changed", () => {
    const coupon = { ...COUPON, startsAt: "2026-12-01T00:00:41.250Z", endsAt: "2026-12-31T16:59:59Z" };
    const untouched = couponSchema.parse(toValues(coupon, NOW));
    expect(keepSeconds(untouched, coupon)).toEqual(toInput(coupon));
    expect(keepSeconds({ ...untouched, endsAt: "2027-01-05T16:59:00.000Z" }, coupon)).toMatchObject({ startsAt: coupon.startsAt, endsAt: "2027-01-05T16:59:00.000Z" });
    expect(keepSeconds(untouched, null)).toEqual(untouched);
  });

  it("starts now and runs thirty days for a new coupon", () => {
    expect(couponSchema.parse(values({}))).toMatchObject({ startsAt: "2026-12-26T03:00:00.000Z", endsAt: "2027-01-25T16:59:00.000Z", customerGroupId: null, minOrderAmount: 0, usageLimit: null, perUserLimit: 1 });
  });

  it("writes the code in capitals", () => {
    expect(couponSchema.parse(values({ code: " tet-2027 " })).code).toBe("TET-2027");
    expect(problems({ code: "tết 2027" })).toHaveProperty("code");
  });

  it("reads money typed with dots", () => {
    expect(couponSchema.parse(values({ maxDiscount: "50.000", minOrderAmount: "200.000" }))).toMatchObject({ maxDiscount: 50000, minOrderAmount: 200000 });
  });

  it("limits a percentage to 100 and wants some money for a fixed amount", () => {
    expect(problems({ discountValue: "101" })).toEqual({ discountValue: "Từ 1 tới 100" });
    expect(problems({ discountType: "FIXED", discountValue: "" })).toEqual({ discountValue: "Nhập số tiền giảm" });
    expect(problems({ discountType: "FIXED", discountValue: "20.000" })).toEqual({});
  });

  it("drops what the chosen type does not use", () => {
    expect(couponSchema.parse(values({ discountType: "FIXED", discountValue: "20.000", maxDiscount: "50.000" })).maxDiscount).toBeNull();
    expect(couponSchema.parse(values({ discountType: "FREE_SHIPPING", discountValue: "10", maxDiscount: "30.000" }))).toMatchObject({ discountValue: 0, maxDiscount: 30000 });
  });

  it("refuses an end before the start, together with other mistakes", () => {
    expect(problems({ name: "", startsAt: "2026-12-26T10:00", endsAt: "2026-12-26T10:00" })).toEqual({ name: "Đặt tên để nhân viên nhận ra", endsAt: "Phải sau lúc bắt đầu" });
  });
});

describe("couponState", () => {
  const state = (patch: Partial<Coupon>) => couponState({ ...COUPON, ...patch }, NOW.getTime());

  it("follows the dates and the number of uses", () => {
    expect(state({})).toBe("RUNNING");
    expect(state({ startsAt: "2026-12-27T00:00:00Z" })).toBe("UPCOMING");
    expect(state({ endsAt: "2026-12-26T03:00:00Z" })).toBe("ENDED");
    expect(state({ usageLimit: 2 })).toBe("USED_UP");
    expect(state({ usageLimit: null })).toBe("RUNNING");
  });

  it("says switched off first, because dates no longer matter", () => {
    expect(state({ isActive: false, endsAt: "2026-12-01T00:00:00Z" })).toBe("OFF");
  });
});
