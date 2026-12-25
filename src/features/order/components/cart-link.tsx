"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";

import { useCart } from "../hooks";

/** @param hasCart server thấy cookie giỏ hàng hoặc cookie đăng nhập. Không có thì khỏi gọi API, giỏ chắc chắn trống. */
export function CartLink({ hasCart = false }: { hasCart?: boolean }) {
  const { data: cart } = useCart({ enabled: hasCart });
  const count = cart?.items.length ?? 0;
  return (
    <Link
      href="/gio-hang"
      aria-label={`Giỏ hàng, ${count} mặt hàng`}
      className="inline-flex h-11 items-center gap-2.5 pr-1 text-[13px] font-bold whitespace-nowrap hover:text-[#ffe08a]"
    >
      <span className="relative">
        <ShoppingCart size={27} strokeWidth={1.7} />
        {count > 0 && (
          <span className="absolute -top-1.5 -right-2 min-w-[18px] rounded-full border border-primary bg-highlight px-1 text-center text-[11px] leading-[17px] text-foreground">
            {count}
          </span>
        )}
      </span>
      <span className="hidden lg:inline">Giỏ hàng</span>
    </Link>
  );
}
