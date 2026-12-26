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

export function changeText({ quantity, previousQuantity, changePercent }: ProductTrend) {
  if (previousQuantity < MIN_BASE || changePercent === null) {
    return `từ ${formatNumber(previousQuantity)} ${quantity > previousQuantity ? "lên" : "xuống"} ${formatNumber(quantity)}`;
  }
  return `${changePercent > 0 ? "+" : "−"}${formatNumber(Math.round(Math.abs(changePercent)))}%`;
}
