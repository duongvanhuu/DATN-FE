import type { CartItemInput, CartLine } from "@/lib/api-types";

/** Hết hàng hoặc ngừng bán: vẫn nằm trong giỏ cho khách biết, nhưng không chọn và không tính tiền. */
export const isBuyable = (line: CartLine) => !line.issues.some((issue) => issue.code === "OUT_OF_STOCK" || issue.code === "DISCONTINUED");

export const linesToOrder = (lines: CartLine[]) => lines.filter((line) => line.isSelected && isBuyable(line));

export const toItems = (lines: CartLine[]): CartItemInput[] => lines.map(({ variantId, quantity }) => ({ variantId, quantity }));

/** Dòng phải sửa số lượng mới đặt được. Giá vừa đổi thì chỉ báo cho khách biết, không chặn. */
export const needsFixing = (line: CartLine) => line.issues.some((issue) => issue.code !== "PRICE_CHANGED");

/** Số nhiều nhất còn bán được mà vẫn đúng bội số. */
export const maxQuantity = ({ available, orderMultiple }: CartLine) => Math.floor(available / orderMultiple) * orderMultiple;

export type Upsell = { quantity: number; unitPrice: number; extraCost: number };

/** Mời mua thêm để sang mốc giá rẻ hơn. Chỉ mời khi khách đã đi được nửa đường và cửa hàng còn đủ hàng. */
export function upsellFor(line: CartLine): Upsell | null {
  const { nextTier, quantity, available, lineTotal } = line;
  if (!nextTier || !isBuyable(line) || quantity * 2 < nextTier.minQuantity || nextTier.minQuantity > available) return null;
  return { quantity: nextTier.minQuantity, unitPrice: nextTier.unitPrice, extraCost: nextTier.minQuantity * nextTier.unitPrice - lineTotal };
}

/** Tiền rẻ hơn so với giá niêm yết, chưa kể mã giảm giá. */
export const savedOnLines = (lines: CartLine[]) => lines.reduce((sum, line) => sum + Math.max(0, line.listPrice * line.quantity - line.lineTotal), 0);
