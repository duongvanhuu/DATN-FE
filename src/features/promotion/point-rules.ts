import type { LoyaltyRules, PointEntry } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

/** Cách tính điểm thành câu. Cửa hàng có thể tắt riêng việc tích điểm hoặc việc dùng điểm. */
export function earnText({ earnAmount }: LoyaltyRules) {
  return earnAmount === null ? "Cửa hàng đang ngừng tích điểm mới." : `Cứ ${formatMoney(earnAmount)} tiền hàng được 1 điểm, cộng khi đơn hoàn thành.`;
}

export function spendText({ pointValue, maxPercent }: LoyaltyRules) {
  return maxPercent === 0 ? "Cửa hàng đang ngừng dùng điểm để giảm giá." : `1 điểm giảm ${formatMoney(pointValue)}, tối đa ${formatNumber(maxPercent)}% tiền hàng của một đơn.`;
}

const LABELS: Record<PointEntry["type"], string> = {
  EARN: "Tích điểm từ đơn",
  REDEEM: "Dùng cho đơn",
  REFUND: "Trả lại điểm của đơn",
  REVOKE: "Thu lại điểm của đơn",
  EXPIRE: "Điểm hết hạn",
  ADJUST: "Cửa hàng điều chỉnh",
};

export const entryLabel = ({ type }: Pick<PointEntry, "type">) => LABELS[type];

/** 120 → "+120", -500 → "−500". */
export const signedPoints = (points: number) => `${points < 0 ? "−" : "+"}${formatNumber(Math.abs(points))}`;
