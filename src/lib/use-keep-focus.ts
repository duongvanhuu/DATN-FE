import { useEffect, useRef } from "react";

/**
 * Làm xong một việc thì nút vừa bấm thường biến mất theo trạng thái mới, tiêu điểm rơi về đầu trang.
 * Gắn `ref` (kèm `tabIndex={-1}`) vào khối chứa nút: `state` đổi mà tiêu điểm đang rơi thì khối nhận lại.
 */
export function useKeepFocus<T extends HTMLElement>(state: unknown) {
  const ref = useRef<T>(null);
  const previous = useRef(state);
  useEffect(() => {
    // Lần tải đầu không tính
    const changed = previous.current !== undefined && previous.current !== state;
    previous.current = state;
    if (!changed) return;
    // Chờ hộp hỏi lại đóng hẳn và trả tiêu điểm của nó xong
    const timer = setTimeout(() => {
      if (document.activeElement === document.body) ref.current?.focus({ preventScroll: true });
    }, 300);
    return () => clearTimeout(timer);
  }, [state]);
  return ref;
}
