import type { PriceTier } from "@/lib/api-types";

/** Đơn giá khi mua `quantity` món: lấy mốc sỉ cao nhất mà số lượng đã đạt, chưa đạt mốc nào thì giá lẻ. */
export function unitPriceFor(quantity: number, price: number, tiers: PriceTier[]) {
  return tiers.reduce((best, tier) => (quantity >= tier.minQuantity ? Math.min(best, tier.unitPrice) : best), price);
}

/** Đưa số khách gõ về số bán được: không dưới mức tối thiểu, đúng bội số, làm tròn lên. */
export function toValidQuantity(quantity: number, { minOrderQty, orderMultiple }: { minOrderQty: number; orderMultiple: number }) {
  return Math.ceil(Math.max(quantity || 0, minOrderQty) / orderMultiple) * orderMultiple;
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
