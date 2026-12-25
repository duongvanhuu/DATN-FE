/** Quy định bán của từng loại hàng: tối thiểu bao nhiêu, mỗi lần tăng bao nhiêu. */
export type QuantityRule = { minOrderQty: number; orderMultiple: number };

/** Đưa số khách gõ về số bán được: không dưới mức tối thiểu, đúng bội số, làm tròn lên. */
export function toValidQuantity(quantity: number, { minOrderQty, orderMultiple }: QuantityRule) {
  return Math.ceil(Math.max(quantity || 0, minOrderQty) / orderMultiple) * orderMultiple;
}
