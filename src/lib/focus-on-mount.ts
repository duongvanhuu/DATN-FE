/**
 * Gắn vào `ref` của một form mở ra tại chỗ, cùng `tabIndex={-1}`: form vừa hiện thì nhận tiêu điểm, trình đọc màn hình đọc tên form.
 * Nút vừa bấm để mở form đã biến mất, không làm vậy thì tiêu điểm rơi về đầu trang.
 * Khai báo ngoài component để React chỉ gọi một lần lúc form hiện ra.
 */
export const focusOnMount = (element: HTMLElement | null) => element?.focus();
