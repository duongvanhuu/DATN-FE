import type { AdminProduct, BundlePart } from "@/lib/api-types";

const keyOf = (part: BundlePart) => `${part.bundleVariantId}-${part.componentVariantId}`;

/** So nội dung, không so thứ tự: backend trả về theo thứ tự của nó. */
export function isSameBundle(a: BundlePart[], b: BundlePart[]) {
  const quantities = new Map(b.map((part) => [keyOf(part), part.quantity]));
  return a.length === b.length && a.every((part) => quantities.get(keyOf(part)) === part.quantity);
}

/** Vì sao không cho sản phẩm này vào bộ được, `null` là được. */
export function whyNotInBundle(component: AdminProduct, bundleId: number): string | null {
  if (component.id === bundleId) return "Bộ kit không chứa chính nó.";
  if (component.productType === "BUNDLE") return `${component.name} cũng là bộ kit, hãy chọn từng món bên trong.`;
  return null;
}

/** Backend chỉ lỗi theo vị trí dòng, như `items[2].componentVariantId`. Đổi ra tên món để nhân viên biết sửa dòng nào. */
export function bundleProblem(fields: { field: string; message: string }[] | undefined, parts: BundlePart[]): string | null {
  const first = fields?.[0];
  if (!first) return null;
  const part = parts[Number(/^items\[(\d+)\]/.exec(first.field)?.[1])];
  return part ? `${part.sku}: ${first.message}` : first.message;
}
