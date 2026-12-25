import { z } from "zod";

import type { ShippingRatesRequest } from "@/lib/api-types";

const count = (max: number, message: string) => z.number(message).int(message).min(0, message).max(max, message);

/** Giới hạn giống backend. Trùng mức cân nặng và thiếu mức cho các tỉnh còn lại thì để backend báo. */
export const shippingRatesSchema = z.object({
  rates: z.array(
    z
      .object({
        provinceId: z.number().nullable(),
        maxWeightGram: count(10_000_000, "Nhập số gram, tối đa 10.000.000").min(1, "Nhập từ 1 gram"),
        fee: count(100_000_000, "Nhập số tiền"),
        minDays: count(60, "0 tới 60"),
        maxDays: count(60, "0 tới 60"),
      })
      .refine(({ minDays, maxDays }) => maxDays >= minDays, { path: ["maxDays"], message: "Nhỏ hơn ngày nhanh nhất" }),
  ),
}) satisfies z.ZodType<ShippingRatesRequest>;

export type ShippingRatesValues = z.infer<typeof shippingRatesSchema>;

/** Gom các dòng theo tỉnh, nhớ vị trí của dòng trong form. "Các tỉnh còn lại" đứng đầu vì hầu hết đơn dùng nó. */
export function groupByProvince(rates: { provinceId: number | null }[]) {
  const groups = new Map<number | null, number[]>([[null, []]]);
  rates.forEach(({ provinceId }, index) => groups.set(provinceId, [...(groups.get(provinceId) ?? []), index]));
  return [...groups].map(([provinceId, indexes]) => ({ provinceId, indexes }));
}
