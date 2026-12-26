"use client";

import { cn } from "cn";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { KeyboardEvent } from "react";

import type { CategoryNode } from "@/lib/api-types";

/** Bàn phím: mũi tên phải sang bảng con, mũi tên trái về lại nhóm đang mở. Gắn vào khối bao cả hai. */
export function moveBetweenLists(event: KeyboardEvent<HTMLElement>) {
  const target = event.key === "ArrowRight" ? "[data-category-panel] a" : event.key === "ArrowLeft" ? "[data-category-list] a[data-current]" : null;
  const link = target && event.currentTarget.querySelector<HTMLElement>(target);
  if (!link) return;
  event.preventDefault();
  link.focus();
}

/** Cột nhóm hàng. `onHover` để chỗ dùng quyết định bảng con hiện ở đâu, chạy cả khi rê chuột lẫn khi phím Tab dừng ở nhóm đó. */
export function CategoryList({ categories, activeId, onHover, onNavigate, className }: {
  categories: CategoryNode[];
  activeId?: number;
  onHover: (category: CategoryNode) => void;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <nav aria-label="Danh mục" data-category-list className={cn("bg-card py-1 text-foreground", className)}>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/danh-muc/${category.slug}`}
          data-current={category.id === activeId || undefined}
          onMouseEnter={() => onHover(category)}
          onFocus={() => onHover(category)}
          onClick={onNavigate}
          className={cn(
            "flex h-[35px] items-center gap-2 pr-2 pl-3 text-[13px] hover:bg-primary-soft hover:text-primary-dark",
            category.id === activeId && "bg-primary-soft font-medium text-primary-dark",
          )}
        >
          {category.imageUrl && <Image src={category.imageUrl} alt="" width={26} height={26} className="size-[26px] shrink-0 object-contain" />}
          <span className="truncate">{category.name}</span>
          <ChevronRight size={13} className="ml-auto shrink-0 text-muted-foreground" aria-hidden="true" />
        </Link>
      ))}
    </nav>
  );
}
