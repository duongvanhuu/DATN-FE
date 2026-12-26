/** Phần sau dấu ? của trang đang mở, đúng kiểu `searchParams` của Next. */
export type Query = Record<string, string | string[] | undefined>;

/** Ghép lại phần sau dấu ?, để link `?sku=...` khách gửi nhau vẫn mở đúng loại hàng ở trang mới. */
export function withQuery(path: string, query: Query) {
  const pairs = Object.entries(query).flatMap(([name, value]) => [value ?? []].flat().map((item) => [name, item]));
  // Đường dẫn có dấu phải mã hoá thì mới nằm được trong header Location
  const { pathname } = new URL(path, "http://web");
  return pairs.length > 0 ? `${pathname}?${new URLSearchParams(pairs)}` : pathname;
}

/** Trình duyệt và Next đưa đường dẫn dạng đã mã hoá. Lưu và tra đều dùng dạng đọc được. Mã hoá sai thì giữ nguyên. */
export function readablePath(path: string) {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

/**
 * Nhân viên thường dán cả link chép từ Google. Chỉ giữ phần đường dẫn, bỏ tên miền và phần sau dấu ? hoặc #.
 *
 * @param origin chỉ bỏ tên miền này. Link sang web khác thì giữ nguyên để backend từ chối
 */
export function toPath(text: string, origin?: string) {
  const link = text.trim();
  if (link.startsWith("/") && !link.startsWith("//")) return readablePath(link.split(/[?#]/)[0]);
  if (!URL.canParse(link)) return link;
  const url = new URL(link);
  return origin === undefined || url.origin === origin ? readablePath(url.pathname) : link;
}
