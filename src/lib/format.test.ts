import { expect, it } from "vitest";

import { formatDateTime, formatMoney } from "./format";

it("tiền có dấu chấm và ký hiệu đồng", () => {
  expect(formatMoney(157000).replace(/\s/g, " ")).toBe("157.000 ₫");
});

it("giờ UTC đổi sang giờ Việt Nam", () => {
  expect(formatDateTime("2026-12-25T18:30:00Z")).toMatch(/01:30.*26\/12\/26/);
});
