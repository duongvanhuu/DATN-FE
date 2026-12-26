import type { PriceTier } from "@/lib/api-types";
import { type QuantityRule, toValidQuantity } from "@/lib/quantity";

/** Đơn giá khi mua `quantity` món: lấy mốc sỉ cao nhất mà số lượng đã đạt, chưa đạt mốc nào thì giá lẻ. */
export function unitPriceFor(quantity: number, price: number, tiers: PriceTier[]) {
  return tiers.reduce((best, tier) => (quantity >= tier.minQuantity ? Math.min(best, tier.unitPrice) : best), price);
}

export type PriceStep = { from: number; to: number | null; unitPrice: number };

/** Các mốc giá để hiện cho khách: "1 - 4 cái", "5 - 19 cái", "từ 20 cái". Mốc cuối không có điểm dừng. */
export function priceSteps(price: number, tiers: PriceTier[], minOrderQty: number): PriceStep[] {
  const starts = [{ minQuantity: minOrderQty, unitPrice: price }, ...tiers.filter((tier) => tier.minQuantity > minOrderQty)];
  return starts.map((step, i) => {
    const next = starts[i + 1];
    return { from: step.minQuantity, to: next ? next.minQuantity - 1 : null, unitPrice: step.unitPrice };
  });
}

export type CheaperStep = { quantity: number; unitPrice: number; extraCost: number };

/**
 * Mua tới bao nhiêu thì đơn giá rẻ hơn. null khi đang ở mốc rẻ nhất, hoặc kho không đủ hàng cho mốc kế tiếp.
 * `extraCost` là tiền trả thêm so với hiện tại, âm nghĩa là mua nhiều hơn mà tổng tiền lại ít đi.
 */
export function nextCheaperStep(quantity: number, price: number, tiers: PriceTier[], rule: QuantityRule, available: number): CheaperStep | null {
  const current = unitPriceFor(quantity, price, tiers);
  const tier = tiers.find(({ minQuantity, unitPrice }) => minQuantity > quantity && unitPrice < current);
  if (!tier) return null;
  const target = toValidQuantity(tier.minQuantity, rule);
  if (target > available) return null;
  const unitPrice = unitPriceFor(target, price, tiers);
  return { quantity: target, unitPrice, extraCost: target * unitPrice - quantity * current };
}
