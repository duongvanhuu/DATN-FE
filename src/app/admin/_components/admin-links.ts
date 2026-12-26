type AdminLink = { href: string; label: string; permission: string };

/** Mỗi mục cần một quyền. Ẩn mục chỉ để đỡ rối, backend vẫn kiểm tra quyền ở từng API. */
const GROUPS: { title: string; links: AdminLink[] }[] = [
  {
    title: "Kinh doanh",
    links: [
      { href: "/admin", label: "Tổng quan", permission: "dashboard.view" },
      { href: "/admin/bao-cao", label: "Báo cáo doanh thu", permission: "dashboard.view" },
    ],
  },
  {
    title: "Bán hàng",
    links: [
      { href: "/admin/don-hang", label: "Đơn hàng", permission: "order.read" },
      { href: "/admin/van-don", label: "Vận đơn", permission: "order.read" },
      { href: "/admin/thanh-toan", label: "Thanh toán", permission: "order.read" },
      { href: "/admin/tra-hang", label: "Trả hàng", permission: "order.read" },
      { href: "/admin/hoan-tien", label: "Hoàn tiền", permission: "order.read" },
      { href: "/admin/phi-giao-hang", label: "Phí giao hàng", permission: "order.read" },
    ],
  },
  {
    title: "Khách hàng",
    links: [
      { href: "/admin/khach-hang", label: "Khách hàng", permission: "customer.read" },
      { href: "/admin/ho-tro", label: "Hỗ trợ khách", permission: "support.handle" },
      { href: "/admin/hoi-dap", label: "Hỏi đáp sản phẩm", permission: "content.write" },
      { href: "/admin/nhom-khach", label: "Nhóm khách", permission: "customer.write" },
      { href: "/admin/ma-giam-gia", label: "Mã giảm giá", permission: "promotion.write" },
    ],
  },
  {
    title: "Hàng hoá",
    links: [
      { href: "/admin/san-pham", label: "Sản phẩm", permission: "product.read" },
      { href: "/admin/danh-muc", label: "Danh mục", permission: "product.read" },
      { href: "/admin/thuong-hieu", label: "Thương hiệu", permission: "product.read" },
      { href: "/admin/thong-so", label: "Thông số", permission: "product.read" },
      { href: "/admin/nhap-excel", label: "Nhập Excel", permission: "product.import" },
      { href: "/admin/gan-anh", label: "Gắn ảnh", permission: "product.import" },
    ],
  },
  {
    title: "Kho",
    links: [
      { href: "/admin/ton-kho", label: "Tồn kho", permission: "inventory.read" },
      { href: "/admin/phieu-kho", label: "Phiếu kho", permission: "inventory.read" },
      { href: "/admin/nha-cung-cap", label: "Nhà cung cấp", permission: "inventory.read" },
      { href: "/admin/kho", label: "Các kho", permission: "inventory.read" },
    ],
  },
  {
    title: "Cửa hàng",
    links: [
      { href: "/admin/chinh-sach", label: "Chính sách", permission: "content.write" },
      { href: "/admin/chuyen-huong", label: "Chuyển hướng link cũ", permission: "content.write" },
      { href: "/admin/cau-hinh", label: "Cấu hình", permission: "setting.write" },
      { href: "/admin/thue", label: "Thuế VAT", permission: "setting.write" },
      { href: "/admin/nhan-vien", label: "Nhân viên", permission: "user.manage" },
      { href: "/admin/vai-tro", label: "Vai trò và quyền", permission: "user.manage" },
      { href: "/admin/nhat-ky", label: "Nhật ký", permission: "audit.read" },
    ],
  },
];

/** Bỏ mục không có quyền, rồi bỏ nhóm không còn mục nào. */
export const allowedGroups = (permissions: string[]) =>
  GROUPS.map(({ title, links }) => ({ title, links: links.filter((link) => permissions.includes(link.permission)) })).filter(({ links }) => links.length > 0);
