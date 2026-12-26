"use client";

import { useEffect } from "react";

/** Một lần bấm chỉ hỏi một lần, dù trang đang có hai form chưa lưu. */
const asked = new WeakSet<Event>();

/**
 * Hỏi lại khi phần đang nhập sắp mất: đóng thẻ, tải lại trang, bấm sang link khác, hoặc bấm nút có `data-leave`
 * (nút nạp mục khác vào chính form này, như "Sửa" ở một dòng khác).
 */
export function useLeaveWarning(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;
    const onUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a[href], [data-leave]") : null;
      if (!target || asked.has(event)) return;
      const isLink = target.matches("a[href]");
      if (isLink && (target.getAttribute("target") === "_blank" || event.ctrlKey || event.metaKey)) return;
      asked.add(event);
      if (window.confirm(`Bạn chưa lưu. ${isLink ? "Rời trang" : "Chuyển sang mục khác"} thì mất phần vừa nhập.`)) return;
      // Chặn trước cả <Link> và nút bấm của React, nên phải nghe ở pha capture
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [isActive]);
}
