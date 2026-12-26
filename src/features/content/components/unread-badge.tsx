"use client";

import { cn } from "cn";

import { useUnreadCount } from "../hooks";

/** Số thông báo chưa đọc, đặt ở góc một biểu tượng. Không có gì mới thì không hiện. */
export function UnreadBadge({ className }: { className?: string }) {
  const count = useUnreadCount();
  if (count === 0) return null;
  return (
    <span className={cn("absolute -top-1.5 -right-2 min-w-[18px] rounded-full border border-primary bg-highlight px-1 text-center text-[11px] leading-[17px] font-bold text-foreground", className)}>
      {count > 99 ? "99+" : count}
      <span className="sr-only"> thông báo chưa đọc</span>
    </span>
  );
}
