"use client";

import { useEffect } from "react";

/** Hỏi lại khi rời trang lúc chưa lưu: đóng thẻ, tải lại trang, hoặc bấm sang link khác trong web. */
export function useLeaveWarning(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;
    const onUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.getAttribute("target") === "_blank" || event.ctrlKey || event.metaKey) return;
      if (window.confirm("Bạn chưa lưu. Rời trang thì mất phần vừa nhập.")) return;
      // Chặn trước cả <Link> của Next, nên phải nghe ở pha capture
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
