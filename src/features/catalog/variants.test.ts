import { expect, it } from "vitest";

import type { Variant } from "@/lib/api-types";

import { findVariant, switchOption } from "./variants";

const variant = (sku: string, ...optionValues: string[]): Variant => ({
  id: 1,
  sku,
  mpn: null,
  name: null,
  optionValues,
  price: 200,
  compareAtPrice: null,
  tiers: [],
  minOrderQty: 1,
  orderMultiple: 1,
  packaging: null,
  packageQuantity: null,
  weightGram: 1,
});

const single10 = variant("10R", "10 Ω", "Lẻ");
const pack10 = variant("10R-G100", "10 Ω", "Gói 100");
const single47 = variant("47R", "47 Ω", "Lẻ"); // 47 Ω không bán theo gói
const all = [single10, pack10, single47];

it("đổi một lựa chọn thì giữ lựa chọn còn lại", () => {
  expect(switchOption(all, single10, 1, "Gói 100")).toEqual({ variant: pack10, isExact: true });
});

it("cách ghép không bán thì chuyển sang món gần nhất có giá trị vừa bấm", () => {
  expect(switchOption(all, pack10, 0, "47 Ω")).toEqual({ variant: single47, isExact: false });
});

it("không có biến thể khớp thì trả về undefined", () => {
  expect(findVariant(all, ["47 Ω", "Gói 100"])).toBeUndefined();
});
