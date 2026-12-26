"use client";

import { cn } from "cn";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { useCart } from "../hooks";

/** @param hasCart server thấy cookie giỏ hàng hoặc cookie đăng nhập. Không có thì khỏi gọi API, giỏ chắc chắn trống. */
export function CartLink({ hasCart = false }: { hasCart?: boolean }) {
  const { data: cart } = useCart({ enabled: hasCart });
  const count = cart?.items.length ?? 0;
  // Đếm tổng số lượng chứ không đếm số món, vì thêm một món đã có trong giỏ thì số món không đổi
  const quantity = cart ? cart.items.reduce((sum, line) => sum + line.quantity, 0) : hasCart ? null : 0;
  const [seen, setSeen] = useState({ quantity, bumps: 0 });
  if (quantity !== seen.quantity) setSeen({ quantity, bumps: seen.quantity !== null && quantity !== null && quantity > seen.quantity ? seen.bumps + 1 : seen.bumps });
  return (
    <Link
      href="/gio-hang"
      aria-label={`Giỏ hàng, ${count} mặt hàng`}
      className="inline-flex h-11 items-center gap-3 pr-1 text-[13px] font-bold whitespace-nowrap hover:text-highlight-light"
    >
      <span className="relative">
        <ShoppingCart size={27} strokeWidth={1.7} />
        {count > 0 && (
          <span
            key={seen.bumps} // Khoá mới thì hoạt ảnh chạy lại từ đầu
            className={cn("absolute -top-1.5 -right-2 min-w-[18px] rounded-full border border-primary bg-highlight px-1 text-center text-[11px] leading-[17px] text-foreground", seen.bumps > 0 && "animate-bump")}
          >
            {count}
          </span>
        )}
      </span>
      <span className="hidden lg:inline">Giỏ hàng</span>
    </Link>
  );
}
