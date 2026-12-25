import type { AdminCategory } from "@/lib/api-types";

export type CategoryOption = { id: number; label: string; isLeaf: boolean };

/** Trải cây danh mục thành một danh sách cho ô chọn: "Điện trở › Điện trở thanh". */
export function categoryOptions(tree: AdminCategory[], parents: string[] = []): CategoryOption[] {
  return tree.flatMap((category) => {
    const path = [...parents, category.name];
    return [{ id: category.id, label: path.join(" › "), isLeaf: category.children.length === 0 }, ...categoryOptions(category.children, path)];
  });
}
