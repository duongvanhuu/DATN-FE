import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ProductCard } from "@/features/catalog/components/product-card";
import type { ProductCard as Product } from "@/lib/api-types";

/** Một tầng hàng: tiêu đề góc xiên, link các loại con, rồi tới hàng. */
export function Floor({ title, href, color, links, children }: { title: string; href: string; color: string; links: { name: string; slug: string }[]; children: ReactNode }) {
  return (
    <section aria-label={title} className="wrap pt-4 max-sm:px-0">
      <div className="flex items-end border-b-2" style={{ borderColor: color }}>
        <h2
          className="ring-on-color shrink-0 py-[7px] pr-[34px] pl-4 text-base leading-[22px] font-bold text-white [clip-path:polygon(0_0,calc(100%-20px)_0,100%_100%,0_100%)] sm:rounded-tl-lg"
          style={{ backgroundColor: color }}
        >
          <Link href={href}>{title}</Link>
        </h2>
        <div className="flex h-9 min-w-0 flex-1 items-center justify-end gap-4 overflow-hidden pl-3 text-[13px] whitespace-nowrap max-sm:pr-3">
          {links.map(({ name, slug }) => (
            <Link key={slug} href={`/danh-muc/${slug}`} className="hover:text-primary max-lg:hidden">
              {name}
            </Link>
          ))}
          <Link href={href} className="flex h-full shrink-0 items-center gap-0.5 font-medium" style={{ color }}>
            Xem tất cả
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
}

/** Thẻ hàng xếp sát nhau, ngăn bằng đường kẻ mảnh. Điện thoại chỉ hiện bốn món để trang không quá dài, lưới ba cột thì chín món cho đủ hàng. */
export function FloorProducts({ products, className }: { products: Product[]; className?: string }) {
  return (
    <div className={`grid grid-cols-2 bg-card sm:grid-cols-3 ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} className="shadow-[0_0_0_0.5px_var(--border)] max-sm:nth-[n+5]:hidden sm:max-xl:nth-[n+10]:hidden" />
      ))}
    </div>
  );
}
