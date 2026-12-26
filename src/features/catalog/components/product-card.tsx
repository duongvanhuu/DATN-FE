import { cn } from "cn";
import { ListChecks, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { AddToCartIcon } from "@/features/order/components/add-to-cart-button";
import type { ProductCard as Product } from "@/lib/api-types";
import { discountPercent, formatCompact, formatMoney, formatRating } from "@/lib/format";

import { imageTransition } from "../opened-product";
import { CardFrame } from "./card-frame";
import { Price } from "./price";
import { WishlistIcon } from "./wishlist-button";

const ACTION = "ml-auto inline-flex h-[30px] w-8 items-center justify-center rounded-md border border-primary bg-card text-primary transition-[color,background-color,scale] duration-150 hover:bg-primary hover:text-white active:scale-90 motion-reduce:active:scale-100 max-md:size-10";

/**
 * @param eager ảnh nằm trong màn hình đầu tiên thì tải ngay, các ảnh khác đợi khách cuộn tới
 * @param morphs bấm vào thì ảnh nở ra thành ảnh trang sản phẩm. Chỉ bật khi mỗi món hiện đúng một lần trên trang, vì tên không được trùng
 */
export function ProductCard({ product, eager = false, morphs = false, className }: { product: Product; eager?: boolean; morphs?: boolean; className?: string }) {
  // Khách tìm "10 kΩ" thì mở trang với đúng loại đó đã chọn sẵn, không phải loại đầu tiên
  const matched = product.matchedVariant;
  const href = matched ? `/san-pham/${product.slug}?sku=${encodeURIComponent(matched.sku)}` : `/san-pham/${product.slug}`;
  const discount = discountPercent(product.priceFrom, product.compareAtPrice);
  const image = product.imageUrl ? (
    <Image src={product.imageUrl} alt="" width={240} height={240} loading={eager ? "eager" : "lazy"} sizes="(max-width: 768px) 50vw, 200px" className="aspect-square w-full object-cover p-2" />
  ) : (
    <span className="block aspect-square bg-muted" />
  );
  return (
    <CardFrame
      id={product.id}
      name={product.name}
      className={cn(
        "group/card relative flex min-w-0 flex-col bg-card transition-shadow hover:z-10 hover:shadow-[0_0_0_1px_var(--primary),0_4px_14px_rgb(7_80_58/0.14)]",
        className,
      )}
    >
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          {morphs ? <ViewTransition {...imageTransition(product.id)}>{image}</ViewTransition> : image}
          {discount > 0 && <span className="absolute top-0 right-0 bg-buy-soft px-1.5 py-0.5 text-xs font-bold text-buy-dark">-{discount}%</span>}
          {!product.inStock && <span className="absolute bottom-2 left-0 rounded-r-full bg-muted-foreground py-0.5 pr-3 pl-1.5 text-xs font-medium text-white">Hết hàng</span>}
        </Link>
        <WishlistIcon productId={product.id} name={product.name} />
      </div>
      <div className="flex flex-1 flex-col px-3 pt-2 pb-3">
        <h3 className="line-clamp-2 h-9 text-[13px] leading-[18px]">
          <Link href={href} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5 flex h-5 gap-1 overflow-hidden">
          {matched && (
            <span className="max-w-[70%] shrink-0 truncate rounded-sm bg-primary-soft px-1.5 text-xs leading-5 font-medium text-primary">
              <span className="sr-only">Loại khớp: </span>
              {matched.name}
            </span>
          )}
          {product.specs.slice(0, matched ? 1 : 2).map((spec) => (
            <span key={spec.code} title={spec.name} className="rounded-sm bg-muted px-1.5 text-xs leading-5 whitespace-nowrap text-foreground-soft last:truncate">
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
              <Star size={13} className="fill-star text-star" aria-hidden="true" />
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
    </CardFrame>
  );
}

/** Khung chờ cũng dùng lưới này để đúng số cột. */
export const GRID = "grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(178px,1fr))]";
/** Thẻ dính liền nhau, ngăn bằng nét mảnh. Một kiểu cho cả web, nên lưới luôn phải nằm trong một mặt trắng. */
const CELL = "shadow-[0_0_0_0.5px_var(--border)]";

const ON_FILTER = { loc: "the-hang", default: "none" };

/**
 * @param eagerCount số ảnh đầu tiên cần tải ngay, xem ProductCard
 * @param isListing danh sách chính của trang: đổi bộ lọc thì thẻ trượt về chỗ mới, bấm vào thì ảnh nở ra
 */
export function ProductGrid({ products, eagerCount = 0, isListing = false, className, cardClassName }: { products: Product[]; eagerCount?: number; isListing?: boolean; className?: string; cardClassName?: string }) {
  return (
    <div className={cn(GRID, className)}>
      {products.map((product, i) => {
        const card = <ProductCard key={product.id} product={product} eager={i < eagerCount} morphs={isListing} className={cn(CELL, cardClassName)} />;
        if (!isListing) return card;
        return (
          <ViewTransition key={product.id} enter={ON_FILTER} exit={ON_FILTER} update={ON_FILTER} default="none">
            {card}
          </ViewTransition>
        );
      })}
    </div>
  );
}
