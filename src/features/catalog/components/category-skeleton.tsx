"use client";

import { cn } from "cn";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const PULSE = "animate-pulse rounded-sm";

type KnownCategory = { name: string; description: string | null; hasChildren: boolean };
/** Những gì quyết định chiều cao phần đầu của từng danh mục, theo slug. */
export type KnownCategories = Record<string, KnownCategory>;

/** Khung chờ phần đầu trang danh mục, cao bằng phần thật để danh sách hàng bên dưới không bị đẩy xuống. */
export function CategorySkeleton({ known }: { known: KnownCategories }) {
  return (
    <div aria-hidden="true">
      <div className="wrap pt-3 pb-2">
        <div className="flex h-[19.5px] items-center">
          <div className={cn(PULSE, "h-3.5 w-40 bg-border")} />
        </div>
      </div>
      <div className="wrap">
        <div className="rounded-lg bg-card px-4 pt-3 pb-4">
          {/* Lúc dựng sẵn khung chung thì chưa biết khách sẽ mở danh mục nào, useParams phải chờ */}
          <Suspense fallback={<div className="h-7" />}>
            <OpenedCategory known={known} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

/** Giữ phần này dưới 500 byte HTML: khối lớn hơn thì React cho hiện sau, và trang lại nhảy khi mở thẳng link. */
function OpenedCategory({ known }: { known: KnownCategories }) {
  const { slug } = useParams<{ slug: string }>();
  const category = known[slug];
  if (!category) return <div className="h-7" />;
  return (
    <>
      <p className="text-xl font-bold">{category.name}</p>
      {category.description && <p className="mt-0.5 text-[13px] text-muted-foreground">{category.description}</p>}
      {category.hasChildren && <div className={cn(PULSE, "mt-3 h-[52px] bg-muted")} />}
    </>
  );
}
