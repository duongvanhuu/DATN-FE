import type { Variant } from "@/lib/api-types";

/** Biến thể có đúng bộ lựa chọn này, ví dụ ["10 kΩ", "Gói 100 con"]. Cửa hàng không bán đủ mọi cách ghép nên có thể không có. */
export const findVariant = (variants: Variant[], values: string[]) => variants.find((variant) => variant.optionValues.every((value, i) => value === values[i]));

/**
 * Khách đổi một lựa chọn: giữ nguyên các lựa chọn khác nếu ghép được, không thì lấy biến thể đầu tiên có giá trị vừa bấm.
 * Nhờ vậy bấm nút nào cũng ra một món mua được, không có nút chết.
 */
export function switchOption(variants: Variant[], current: Variant, optionIndex: number, value: string) {
  const wanted = current.optionValues.map((old, i) => (i === optionIndex ? value : old));
  const exact = findVariant(variants, wanted);
  return { variant: exact ?? variants.find((variant) => variant.optionValues[optionIndex] === value), isExact: exact !== undefined };
}
