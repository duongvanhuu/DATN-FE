import type { PriceTier } from "@/lib/api-types";

/** Đơn giá khi mua `quantity` món: lấy mốc sỉ cao nhất mà số lượng đã đạt, chưa đạt mốc nào thì giá lẻ. */
export function unitPriceFor(quantity: number, price: number, tiers: PriceTier[]) {
  return tiers.reduce((best, tier) => (quantity >= tier.minQuantity ? Math.min(best, tier.unitPrice) : best), price);
}

/** Đưa số khách gõ về số bán được: không dưới mức tối thiểu, đúng bội số, làm tròn lên. */
export function toValidQuantity(quantity: number, { minOrderQty, orderMultiple }: { minOrderQty: number; orderMultiple: number }) {
  return Math.ceil(Math.max(quantity || 0, minOrderQty) / orderMultiple) * orderMultiple;
}
