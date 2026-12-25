import { expect, it } from "vitest";

import { groupByProvince, shippingRatesSchema } from "./shipping-rates";

const rate = { provinceId: null, maxWeightGram: 2000, fee: 30000, minDays: 2, maxDays: 5 };

it("puts the remaining provinces first even when they come last or have no rate yet", () => {
  expect(groupByProvince([{ provinceId: 1 }, { provinceId: 79 }, { provinceId: 1 }, { provinceId: null }])).toEqual([
    { provinceId: null, indexes: [3] },
    { provinceId: 1, indexes: [0, 2] },
    { provinceId: 79, indexes: [1] },
  ]);
  expect(groupByProvince([])).toEqual([{ provinceId: null, indexes: [] }]);
});

it.each([
  ["an empty box", { fee: NaN }, "fee"],
  ["zero weight", { maxWeightGram: 0 }, "maxWeightGram"],
  ["half a day", { minDays: 1.5 }, "minDays"],
  ["slowest before fastest", { minDays: 5, maxDays: 2 }, "maxDays"],
])("refuses %s", (_, patch, field) => {
  const result = shippingRatesSchema.safeParse({ rates: [{ ...rate, ...patch }] });
  expect(result.error?.issues.map((issue) => issue.path)).toEqual([["rates", 0, field]]);
});

it("accepts free shipping and same-day delivery", () => {
  expect(shippingRatesSchema.safeParse({ rates: [{ ...rate, fee: 0, minDays: 0, maxDays: 0 }] }).success).toBe(true);
});
