import { expect, it } from "vitest";

import { discountPercent, formatCompact, formatDate, formatDateTime, formatMoney, fromVietnamTime, toVietnamTime, vietnamDay } from "./format";

it("tiền có dấu chấm và chữ đ", () => {
  expect(formatMoney(157000)).toBe("157.000đ");
});

it("giờ UTC đổi sang giờ Việt Nam", () => {
  expect(formatDateTime("2026-12-25T18:30:00Z")).toMatch(/01:30.*26\/12\/26/);
});

it("ngày viết đủ hai số và năm bốn số, tính theo giờ Việt Nam", () => {
  expect(formatDate("2025-12-31T17:00:00Z")).toBe("01/01/2026");
});

it("số lượt bán từ một nghìn thì viết gọn", () => {
  expect(formatCompact(962)).toBe("962");
  expect(formatCompact(1530)).toBe("1,5k");
  expect(formatCompact(24600)).toBe("24,6k");
});

it("phần trăm giảm làm tròn xuống, không có giá gạch thì bằng 0", () => {
  expect(discountPercent(145000, 168000)).toBe(13);
  expect(discountPercent(145000, null)).toBe(0);
});

it("is already the next day in Vietnam while London is still on the previous one", () => {
  expect(vietnamDay(new Date("2026-12-24T17:30:00Z"))).toBe("2026-12-25");
  expect(vietnamDay(new Date("2026-12-24T16:59:00Z"))).toBe("2026-12-24");
});

it("reads and fills the date picker in Vietnam time", () => {
  expect(fromVietnamTime("2026-12-31T08:00")).toBe("2026-12-31T01:00:00.000Z");
  expect(toVietnamTime(new Date("2026-12-31T18:05:40Z"))).toBe("2027-01-01T01:05");
});
