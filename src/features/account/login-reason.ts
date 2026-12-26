type Reason = { text: string; link?: { href: string; label: string } };

/** Xếp từ đường dẫn dài tới ngắn, cái nào khớp trước thì dùng. */
const REASONS: [prefix: string, reason: Reason][] = [
  [
    "/tai-khoan/bom",
    { text: "Mua theo danh sách linh kiện cần tài khoản: bạn tải file danh sách (BOM) lên, cửa hàng tìm sẵn từng món và lưu lại để lần sau mua tiếp. Đăng nhập xong là tới ngay trang đó." },
  ],
  ["/tai-khoan/don-hang", { text: "Đăng nhập để xem đơn hàng của bạn. Đặt hàng không dùng tài khoản thì", link: { href: "/tra-cuu-don", label: "tra cứu bằng mã đơn và số điện thoại" } }],
  ["/tai-khoan/yeu-thich", { text: "Đăng nhập để xem những món bạn đã lưu." }],
  ["/tai-khoan/ho-tro", { text: "Đăng nhập để xem các yêu cầu hỗ trợ của bạn. Chưa có tài khoản thì", link: { href: "/ho-tro", label: "gửi yêu cầu ở trang Hỗ trợ" } }],
  ["/tai-khoan", { text: "Đăng nhập để vào trang tài khoản của bạn." }],
  ["/admin", { text: "Trang quản trị dành cho nhân viên cửa hàng. Đăng nhập bằng tài khoản được cấp." }],
];

/**
 * Vì sao khách bị đưa tới trang đăng nhập, theo trang họ định mở. Không có câu này thì bấm "Mua theo danh sách" ở trang chủ
 * chỉ thấy một form đăng nhập, không biết mình bấm nhầm hay web hỏng.
 */
export function loginReason(returnTo: string): Reason | null {
  const path = returnTo.split(/[?#]/)[0] ?? "";
  return REASONS.find(([prefix]) => path === prefix || path.startsWith(`${prefix}/`))?.[1] ?? null;
}
