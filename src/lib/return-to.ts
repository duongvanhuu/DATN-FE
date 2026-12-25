/**
 * Trang cần quay lại sau khi đăng nhập. Chỉ nhận đường dẫn trong web này: để nguyên thì kẻ gian gửi link
 * /dang-nhap?returnTo=https://trang-gia.example, khách đăng nhập thật xong bị đưa sang trang giả.
 */
export function safeReturnTo(value: string | string[] | undefined): string {
  const path = Array.isArray(value) ? value[0] : value;
  // "//trang-gia" và "/\trang-gia" cũng được trình duyệt hiểu là sang web khác
  return path && /^\/(?![/\\])/.test(path) ? path : "/";
}

export const withReturnTo = (page: string, returnTo: string) => (returnTo === "/" ? page : `${page}?returnTo=${encodeURIComponent(returnTo)}`);
