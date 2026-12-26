// Khối "Hàng đang lên, đang xuống": tính trên khoảng nào và ghi mức đổi ra sao
import type { ProductTrend } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { addDays, type Range } from "./period";
import { dayCount } from "./series";

const MIN_DAYS = 7;
/** Ít hơn chừng này ở kỳ so sánh thì phần trăm chỉ là nhiễu: từ 2 lên 115 thành "+5.650%". */
const MIN_BASE = 5;

/** Vài ngày chưa đủ để thấy xu hướng, nên kỳ ngắn hơn một tuần thì xem 7 ngày tính tới ngày cuối của kỳ. */
export function trendRange(range: Range): { range: Range; isWidened: boolean } {
  const isWidened = dayCount(range) < MIN_DAYS;
  return { range: isWidened ? { from: addDays(range.to, 1 - MIN_DAYS), to: range.to } : range, isWidened };
}

/**
 * Món đổi nhiều cái nhất đứng trên, đúng theo con số đang hiện. Backend xếp theo phần trăm đã làm mượt, nhìn vào "+350, +365, +250"
 * tưởng là xếp lộn.
 */
export function biggestMoves(items: ProductTrend[], limit: number) {
  return [...items].sort((a, b) => Math.abs(b.quantity - b.previousQuantity) - Math.abs(a.quantity - a.previousQuantity)).slice(0, limit);
}

/** "+98 cái". */
export function quantityChange({ quantity, previousQuantity }: ProductTrend) {
  return `${quantity > previousQuantity ? "+" : "−"}${formatNumber(Math.abs(quantity - previousQuantity))} cái`;
}

/** Số phụ. `null` khi kỳ so sánh ít quá: chỉ còn "từ mấy lên mấy" là nói được điều gì. */
export function percentText({ previousQuantity, changePercent }: ProductTrend) {
  if (previousQuantity < MIN_BASE || changePercent === null) return null;
  return `${changePercent > 0 ? "+" : "−"}${formatNumber(Math.round(Math.abs(changePercent)))}%`;
}

/** "từ 2 lên 115 cái". */
export const fromTo = ({ quantity, previousQuantity }: ProductTrend) =>
  `từ ${formatNumber(previousQuantity)} ${quantity > previousQuantity ? "lên" : "xuống"} ${formatNumber(quantity)} cái`;
