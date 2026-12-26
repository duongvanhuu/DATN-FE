import { cn } from "cn";
import { ListChecks, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AddToCartIcon } from "@/features/order/components/add-to-cart-button";
import type { ProductCard as Product } from "@/lib/api-types";
import { discountPercent, formatCompact, formatMoney, formatRating } from "@/lib/format";

import { Price } from "./price";
import { WishlistIcon } from "./wishlist-button";

const ACTION = "ml-auto inline-flex h-[30px] w-8 items-center justify-center rounded-md border border-primary bg-card text-primary hover:bg-primary hover:text-white max-md:size-10";

/** @param eager ảnh nằm trong màn hình đầu tiên thì tải ngay, các ảnh khác đợi khách cuộn tới */
export function ProductCard({ product, eager = false, className }: { product: Product; eager?: boolean; className?: string }) {
  const href = `/san-pham/${product.slug}`;
  const discount = discountPercent(product.priceFrom, product.compareAtPrice);
  return (
    <article
      className={cn(
        "group/card relative flex min-w-0 flex-col bg-card transition-shadow hover:z-10 hover:shadow-[0_0_0_1px_var(--primary),0_4px_14px_rgb(7_80_58/0.14)]",
        className,
      )}
    >
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          {product.imageUrl ? (
            <Image src={product.imageUrl} alt="" width={240} height={240} loading={eager ? "eager" : "lazy"} sizes="(max-width: 768px) 50vw, 200px" className="aspect-square w-full object-cover" />
          ) : (
            <span className="block aspect-square bg-muted" />
          )}
          {discount > 0 && <span className="absolute top-0 right-0 bg-buy-soft px-1.5 py-0.5 text-xs font-bold text-[#b0170e]">-{discount}%</span>}
          {!product.inStock && <span className="absolute bottom-2 left-0 rounded-r-full bg-muted-foreground py-0.5 pr-2.5 pl-1.5 text-[11px] font-medium text-white">Hết hàng</span>}
        </Link>
        <WishlistIcon productId={product.id} name={product.name} />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-2 pb-2.5">
        <h3 className="line-clamp-2 h-9 text-[13px] leading-[18px]">
          <Link href={href} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex h-5 gap-1 overflow-hidden">
          {product.specs.slice(0, 2).map((spec) => (
            <span key={spec.code} title={spec.name} className="rounded-sm bg-muted px-1.5 text-[11px] leading-5 whitespace-nowrap text-[#434b4f] last:truncate">
              {spec.text}
            </span>
          ))}
        </div>
        <div className="mt-2">
          <Price amount={product.priceFrom} compareAt={product.compareAtPrice} from={product.priceTo > product.priceFrom} />
        </div>
        <p className="mt-px h-[17px] text-xs leading-[17px] text-primary tabular-nums">
          {product.firstTier && `Từ ${product.firstTier.minQuantity} cái: ${formatMoney(product.firstTier.unitPrice)}`}
        </p>
        <div className="mt-auto flex items-center gap-1 pt-1 text-xs text-muted-foreground">
          {product.ratingCount > 0 && (
            <>
              <Star size={13} className="fill-[#f5a300] text-[#f5a300]" aria-hidden="true" />
              <span className="sr-only">Điểm đánh giá </span>
              {formatRating(product.ratingAvg)}
            </>
          )}
          {product.soldCount > 0 && <span className="ml-1 truncate">Đã bán {formatCompact(product.soldCount)}</span>}
          {product.variantId !== null ? (
            <AddToCartIcon variantId={product.variantId} quantity={product.minOrderQty ?? 1} name={product.name} disabled={!product.inStock} className={ACTION} />
          ) : (
            // Nhiều loại thì phải chọn ở trang sản phẩm trước
            <Link href={href} aria-label={`Chọn loại: ${product.name}`} title={`Có ${product.variantCount} loại`} className={ACTION}>
              <ListChecks size={18} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

/** @param eagerCount số ảnh đầu tiên cần tải ngay, xem ProductCard */
export function ProductGrid({ products, eagerCount = 0, className }: { products: Product[]; eagerCount?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(178px,1fr))] sm:gap-2", className)}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} eager={i < eagerCount} className="overflow-hidden rounded-md" />
      ))}
    </div>
  );
}
