"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";

import { buttonVariants } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { FormError } from "@/components/ui/text-field";

import { useWishlist } from "../wishlist";
import { ProductGrid } from "./product-card";

export function WishlistPanel() {
  const [page, setPage] = useQueryState("trang", parseAsInteger.withDefault(1).withOptions({ history: "push" }));
  const { data, error, isPlaceholderData } = useWishlist(page);
  if (error && !data) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  if (data.data.length === 0) {
    return (
      <EmptyList
        meta={data.meta}
        onFirstPage={() => void setPage(null)}
        title="Bạn chưa lưu món nào"
        action={
          <Link href="/danh-muc" className={buttonVariants()}>
            Xem hàng
          </Link>
        }
      >
        Bấm trái tim ở góc ảnh sản phẩm, món đó sẽ nằm ở đây để lần sau mua cho nhanh.
      </EmptyList>
    );
  }
  return (
    <div className={cn(isPlaceholderData && "opacity-60")}>
      <div className="overflow-clip rounded-lg bg-card">
        <ProductGrid products={data.data} eagerCount={5} />
      </div>
      <Pager meta={data.meta} onPage={(next) => void setPage(next)} />
    </div>
  );
}
