"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { useAddCartItem } from "../hooks";

/** Thêm vào giỏ rồi báo cho khách. Có `onAdded` thì gọi hàm đó thay cho lời báo, ví dụ chuyển thẳng sang giỏ hàng. */
export function useAddToCart() {
  const add = useAddCartItem();
  return {
    isPending: add.isPending,
    addToCart: (item: { variantId: number; quantity: number; name: string }, onAdded?: () => void) =>
      add.mutate(
        { variantId: item.variantId, quantity: item.quantity },
        {
          onSuccess: () => {
            if (onAdded) return onAdded();
            toast.success(`Đã thêm vào giỏ: ${item.name}`, {
              action: (
                <Link href="/gio-hang" className="ml-auto shrink-0 text-link underline">
                  Xem giỏ
                </Link>
              ),
            });
          },
          onError: (error) => toast.error(error.message),
        },
      ),
  };
}

export function AddToCartIcon({ variantId, quantity, name, disabled, className }: { variantId: number; quantity: number; name: string; disabled: boolean; className?: string }) {
  const { addToCart, isPending } = useAddToCart();
  return (
    <button
      type="button"
      disabled={disabled || isPending}
      onClick={() => addToCart({ variantId, quantity, name })}
      aria-label={`Thêm vào giỏ: ${name}`}
      className={`${className} disabled:pointer-events-none disabled:opacity-40`}
    >
      <ShoppingCart size={18} strokeWidth={1.9} />
    </button>
  );
}
