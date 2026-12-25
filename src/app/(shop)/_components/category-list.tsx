"use client";

import { cn } from "cn";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { CategoryNode } from "@/lib/api-types";

/** Cột nhóm hàng. `onHover` để chỗ dùng quyết định bảng con hiện ở đâu. */
export function CategoryList({ categories, activeId, onHover, onNavigate, className }: {
  categories: CategoryNode[];
  activeId?: number;
  onHover: (category: CategoryNode) => void;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <nav aria-label="Danh mục" className={cn("bg-card py-1 text-foreground", className)}>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/danh-muc/${category.slug}`}
          onMouseEnter={() => onHover(category)}
          onClick={onNavigate}
          className={cn(
            "flex h-[35px] items-center gap-2 px-2.5 text-[13px] hover:bg-primary-soft hover:text-primary-dark",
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
