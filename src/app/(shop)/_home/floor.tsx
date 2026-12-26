import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { RailHead } from "@/components/section-head";
import { ProductCard } from "@/features/catalog/components/product-card";
import type { ProductCard as Product } from "@/lib/api-types";

/** Một tầng hàng: tiêu đề góc xiên, link các loại con, rồi tới hàng. */
export function Floor({ title, href, links, children }: { title: string; href: string; links: { name: string; slug: string }[]; children: ReactNode }) {
  return (
    <section aria-label={title} className="wrap pt-4 max-sm:px-0">
      <div className="overflow-hidden bg-card sm:rounded-lg">
        <RailHead title={title} href={href}>
          {links.map(({ name, slug }) => (
            <Link key={slug} href={`/danh-muc/${slug}`} className="hover:text-primary max-lg:hidden">
              {name}
            </Link>
          ))}
          <Link href={href} className="flex h-full shrink-0 items-center gap-0.5 font-medium text-primary">
            Xem tất cả
            <ChevronRight size={14} />
          </Link>
        </RailHead>
        {children}
      </div>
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
