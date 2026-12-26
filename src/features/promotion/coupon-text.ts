import type { PublicCoupon } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

type Discount = Pick<PublicCoupon, "discountType" | "discountValue" | "maxDiscount">;
type Condition = Pick<PublicCoupon, "minOrderAmount" | "firstOrderOnly" | "isLimited">;

/** "Giảm 10%, nhiều nhất 50.000đ" */
export function discountText({ discountType, discountValue, maxDiscount }: Discount) {
  const cap = maxDiscount ? `, nhiều nhất ${formatMoney(maxDiscount)}` : "";
  if (discountType === "FREE_SHIPPING") return `Miễn phí giao hàng${cap}`;
  return `Giảm ${discountType === "PERCENT" ? `${discountValue}%` : formatMoney(discountValue)}${cap}`;
}

/** "Đơn từ 200.000đ, chỉ một số món". Không có điều kiện thì là chuỗi rỗng. */
export function conditionText({ minOrderAmount, firstOrderOnly, isLimited }: Condition) {
  const text = [minOrderAmount > 0 && `đơn từ ${formatMoney(minOrderAmount)}`, firstOrderOnly && "đơn đầu tiên", isLimited && "chỉ một số món"].filter(Boolean).join(", ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
