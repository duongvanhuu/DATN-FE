"use client";

import { cn } from "cn";
import { Heart } from "lucide-react";
import { Suspense } from "react";

import { useWishlistToggle } from "../wishlist";

type Props = { productId: number; name: string };

/** Đọc địa chỉ trang để biết quay lại đâu sau khi đăng nhập, nên phải nằm trong `<Suspense>` để trang vẫn dựng sẵn được. */
export const WishlistIcon = (props: Props) => (
  <Suspense>
    <Icon {...props} />
  </Suspense>
);

/** Trái tim ở góc ảnh. Máy có chuột thì chỉ hiện khi rê vào thẻ, món đã lưu thì luôn hiện. */
function Icon({ productId, name }: Props) {
  const { isSaved, toggle } = useWishlistToggle(productId);
  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={`Lưu vào yêu thích: ${name}`}
      onClick={toggle}
      className={cn(
        "absolute right-1.5 bottom-1.5 inline-flex size-8 items-center justify-center rounded-full bg-card/90 text-muted-foreground shadow-[0_1px_4px_rgb(7_50_36/0.2)] transition-opacity hover:text-primary focus-visible:opacity-100 max-md:size-9",
        isSaved ? "text-primary" : "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:opacity-100",
      )}
    >
      <Heart size={17} className={cn(isSaved && "fill-current")} aria-hidden="true" />
    </button>
  );
}

export const WishlistText = (props: Props) => (
  <Suspense>
    <Text {...props} />
  </Suspense>
);

/** Nút có chữ, ở dòng dưới tên sản phẩm. */
function Text({ productId, name }: Props) {
  const { isSaved, toggle } = useWishlistToggle(productId);
  return (
    <button type="button" aria-pressed={isSaved} aria-label={`Lưu vào yêu thích: ${name}`} onClick={toggle} className={cn("inline-flex items-center gap-1 hover:text-primary max-md:min-h-9", isSaved && "text-primary")}>
      <Heart size={15} className={cn(isSaved && "fill-current")} aria-hidden="true" />
      {isSaved ? "Đã lưu" : "Yêu thích"}
    </button>
  );
}
