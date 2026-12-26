"use client";

import { cn } from "cn";
import { useParams } from "next/navigation";
import { Suspense } from "react";

const PULSE = "animate-pulse rounded-sm";

type KnownCategory = { name: string; description: string | null; hasChildren: boolean };
/** Những gì quyết định chiều cao phần đầu của từng danh mục, theo slug. */
export type KnownCategories = Record<string, KnownCategory>;

/** Khung chờ đường dẫn và tên trang, cao bằng phần thật để phần bên dưới không bị đẩy xuống. */
export function CategorySkeleton({ known }: { known: KnownCategories }) {
  return (
    <div aria-hidden="true">
      <div className="wrap pt-3 pb-2">
        <div className="flex h-[19.5px] items-center">
          <div className={cn(PULSE, "h-3.5 w-40 bg-border")} />
        </div>
      </div>
      <div className="wrap">
        {/* Lúc dựng sẵn khung chung thì chưa biết khách sẽ mở danh mục nào, useParams phải chờ */}
        <Suspense fallback={<div className="h-7" />}>
          <OpenedName known={known} />
        </Suspense>
      </div>
    </div>
  );
}

/** Khung chờ phần đầu của mặt danh sách: mô tả và nhóm con. */
export function CategoryTopSkeleton({ known }: { known: KnownCategories }) {
  return (
    <div aria-hidden="true">
      <Suspense fallback={<div className="h-5" />}>
        <OpenedTop known={known} />
      </Suspense>
    </div>
  );
}

function useOpened(known: KnownCategories) {
  const { slug } = useParams<{ slug: string }>();
  return known[slug];
}

/** Giữ mỗi khối dưới 500 byte HTML: khối lớn hơn thì React cho hiện sau, và trang lại nhảy khi mở thẳng link. */
function OpenedName({ known }: { known: KnownCategories }) {
  const category = useOpened(known);
  return category ? <p className="text-xl font-bold">{category.name}</p> : <div className="h-7" />;
}

function OpenedTop({ known }: { known: KnownCategories }) {
  const category = useOpened(known);
  return (
    <>
      {category?.description && <p className="text-[13px] text-muted-foreground">{category.description}</p>}
      {category?.hasChildren && <div className={cn(PULSE, "h-[52px] bg-muted not-first:mt-3")} />}
    </>
  );
}
