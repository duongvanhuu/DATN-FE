import type { Return, ReturnReceipt } from "@/lib/api-types";

/** Kho đếm được bao nhiêu, trong đó mấy cái hỏng. Người đếm nghĩ như vậy, còn backend cần số tốt và số hỏng. */
export type Counted = { total: number; damaged: number };

/** Mở form ra là coi như đủ hàng và còn tốt cả, trường hợp hay gặp nhất. */
export const expectAll = ({ items }: Pick<Return, "items">): Record<number, Counted> => Object.fromEntries(items.map(({ orderItemId, quantity }) => [orderItemId, { total: quantity, damaged: 0 }]));

export const toReceipt = (counted: Record<number, Counted>): ReturnReceipt => ({
  items: Object.entries(counted).map(([id, { total, damaged }]) => ({ orderItemId: Number(id), receivedQuantity: total - damaged, damagedQuantity: damaged })),
});

export const countAll = (counted: Record<number, Counted>) => Object.values(counted).reduce((sum, { total }) => sum + total, 0);
