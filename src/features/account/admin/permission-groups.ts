import type { Permission } from "@/lib/api-types";

/** Phần trước dấu chấm của mã quyền → nhóm hiện trên trang. */
const GROUPS = [
  { label: "Hàng hoá và kho", prefixes: ["product", "inventory"] },
  { label: "Đơn hàng và thanh toán", prefixes: ["order", "payment"] },
  { label: "Khách hàng và nội dung", prefixes: ["customer", "support", "review", "content", "promotion"] },
  { label: "Báo cáo", prefixes: ["dashboard", "report"] },
];

/** Quyền không thuộc nhóm nào ở trên thì nằm trong "Hệ thống", để backend thêm quyền mới vẫn hiện ra. */
export function groupPermissions(permissions: Permission[]) {
  const labelOf = ({ code }: Permission) => GROUPS.find((group) => group.prefixes.some((prefix) => code.startsWith(`${prefix}.`)))?.label ?? "Hệ thống";
  return [...GROUPS.map((group) => group.label), "Hệ thống"]
    .map((label) => ({ label, permissions: permissions.filter((permission) => labelOf(permission) === label) }))
    .filter((group) => group.permissions.length > 0);
}
