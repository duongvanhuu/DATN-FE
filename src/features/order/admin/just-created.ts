/** Đơn vừa tạo ở trang "Tạo đơn", để trang đơn đưa tiêu điểm về mã đơn (nút vừa bấm đã ở trang khác). */
let created: string | undefined;

export const markCreated = (code: string) => void (created = code);

export function takeCreated(code: string) {
  if (created !== code) return false;
  created = undefined;
  return true;
}
