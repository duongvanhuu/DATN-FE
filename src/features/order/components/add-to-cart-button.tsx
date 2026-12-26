"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Check, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useAddCartItem } from "../hooks";

/**
 * Thêm vào giỏ rồi báo cho khách. Có `onAdded` thì gọi hàm đó thay cho lời báo, ví dụ chuyển thẳng sang giỏ hàng.
 * `addedId` là loại vừa thêm xong, để nút của nó hiện dấu tích một lúc.
 */
export function useAddToCart() {
  const add = useAddCartItem();
  const queryClient = useQueryClient();
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    if (addedId === null) return;
    const timer = setTimeout(() => setAddedId(null), 1200);
    return () => clearTimeout(timer);
  }, [addedId]);

  return {
    isPending: add.isPending,
    addedId,
    addToCart: (item: { variantId: number; quantity: number; name: string }, onAdded?: () => void) =>
      add.mutate(
        { variantId: item.variantId, quantity: item.quantity },
        {
          onSuccess: () => {
            if (onAdded) return onAdded();
            setAddedId(item.variantId);
            toast.success(`Đã thêm vào giỏ: ${item.name}`, {
              action: (
                <Link href="/gio-hang" className="ml-auto shrink-0 text-link underline">
                  Xem giỏ
                </Link>
              ),
            });
          },
          onError: (error) => {
            toast.error(error.message);
            // Người khác vừa mua mất. Hỏi lại số còn để trang sản phẩm đổi theo, thay vì vẫn ghi "Còn 1"
            if (error.code === "OUT_OF_STOCK") void queryClient.invalidateQueries({ queryKey: ["offers"] });
          },
        },
      ),
  };
}

export function AddToCartIcon({ variantId, quantity, name, disabled, className }: { variantId: number; quantity: number; name: string; disabled: boolean; className?: string }) {
  const { addToCart, isPending, addedId } = useAddToCart();
  return (
    <button
      type="button"
      disabled={disabled}
      // Đang gửi thì không khoá hẳn nút: nút bị khoá là mất tiêu điểm, người dùng bàn phím phải Tab lại từ đầu trang
      aria-disabled={isPending || undefined}
      onClick={() => !isPending && addToCart({ variantId, quantity, name })}
      aria-label={`Thêm vào giỏ: ${name}`}
      className={`${className} disabled:pointer-events-none disabled:opacity-40 aria-disabled:opacity-40`}
    >
      {addedId === variantId ? <Check size={18} strokeWidth={2.4} /> : <ShoppingCart size={18} strokeWidth={1.9} />}
    </button>
  );
}

/** Chữ trong nút lớn: vừa thêm xong thì đổi thành dấu tích, để khách biết đã bấm được mà không phải nhìn đi chỗ khác. */
export const AddToCartLabel = ({ isAdded }: { isAdded: boolean }) =>
  isAdded ? (
    <>
      <Check size={20} strokeWidth={2.4} />
      Đã thêm
    </>
  ) : (
    <>
      <ShoppingCart size={20} />
      Thêm vào giỏ
    </>
  );
