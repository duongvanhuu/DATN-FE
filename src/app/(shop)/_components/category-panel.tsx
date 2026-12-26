"use client";

import Image from "next/image";
import Link from "next/link";

import { useBestSellers } from "@/features/catalog/hooks";
import type { CategoryNode } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

/** Bảng con của một nhóm hàng: ô ảnh từng loại bên trái, ba món bán chạy bên phải. */
export function CategoryPanel({ category, onNavigate }: { category: CategoryNode; onNavigate?: () => void }) {
  const { data: products } = useBestSellers(category.slug);
  return (
    <div data-category-panel className="flex h-full bg-card text-foreground">
      <div className="min-w-0 flex-1 p-4">
        <p className="flex items-baseline gap-3">
          <b className="text-base">{category.name}</b>
          <Link href={`/danh-muc/${category.slug}`} onClick={onNavigate} className="text-[13px] text-link hover:underline">
            Xem tất cả
          </Link>
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1 xl:grid-cols-3">
          {category.children.map((child) => (
            <li key={child.id}>
              <Link
                href={`/danh-muc/${child.slug}`}
                onClick={onNavigate}
                className="flex min-h-16 items-center gap-2.5 rounded-md p-1 text-[13px] leading-tight hover:bg-primary-soft hover:text-primary-dark"
              >
                {child.imageUrl && <Image src={child.imageUrl} alt="" width={56} height={56} className="size-14 shrink-0 rounded-md object-cover" />}
                {child.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden w-60 shrink-0 bg-[#f6f8f7] p-3.5 lg:block">
        <p className="text-[13px] font-bold">Bán chạy trong nhóm</p>
        {products?.map((product) => (
          <Link
            key={product.id}
            href={`/san-pham/${product.slug}`}
            onClick={onNavigate}
            className="flex gap-2.5 border-b py-2.5 text-[13px] leading-snug last:border-0 hover:text-primary"
          >
            {product.imageUrl && <Image src={product.imageUrl} alt="" width={60} height={60} className="size-15 shrink-0 rounded-md object-cover" />}
            <span>
              <span className="line-clamp-2">{product.name}</span>
              <b className="text-[15px] text-buy">{formatMoney(product.priceFrom)}</b>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
