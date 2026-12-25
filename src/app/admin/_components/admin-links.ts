/** Mỗi mục cần một quyền. Ẩn mục chỉ để đỡ rối, backend vẫn kiểm tra quyền ở từng API. */
export const ADMIN_LINKS = [
  { href: "/admin/san-pham", label: "Sản phẩm", permission: "product.read" },
  { href: "/admin/danh-muc", label: "Danh mục", permission: "product.read" },
  { href: "/admin/thuong-hieu", label: "Thương hiệu", permission: "product.read" },
  { href: "/admin/chinh-sach", label: "Chính sách", permission: "content.write" },
  { href: "/admin/cau-hinh", label: "Cấu hình", permission: "setting.write" },
  { href: "/admin/nhan-vien", label: "Nhân viên", permission: "user.manage" },
  { href: "/admin/vai-tro", label: "Vai trò và quyền", permission: "user.manage" },
  { href: "/admin/nhat-ky", label: "Nhật ký", permission: "audit.read" },
];

export const allowedLinks = (permissions: string[]) => ADMIN_LINKS.filter((link) => permissions.includes(link.permission));
