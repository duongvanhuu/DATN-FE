import type { ProductRelation, RelatedProduct } from "@/lib/api-types";

type RelationType = RelatedProduct["type"];

/** API nhận hàng thay thế và phụ kiện chung một danh sách, nên sửa loại này thì phải gửi kèm loại kia, không thì loại kia bị xoá. */
export function withRelated(relations: ProductRelation[], type: RelationType, productIds: number[]): ProductRelation[] {
  const others = relations.filter((relation) => relation.type !== type).map(({ relatedProductId, type, sortOrder }) => ({ relatedProductId, type, sortOrder }));
  return [...others, ...productIds.map((relatedProductId, sortOrder) => ({ relatedProductId, type, sortOrder }))];
}

/** Đổi chỗ với món đứng ngay trước. */
export const moveUp = (ids: number[], index: number) => (index === 0 ? ids : [...ids.slice(0, index - 1), ids[index], ids[index - 1], ...ids.slice(index + 1)]);
