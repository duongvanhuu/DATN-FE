"use client";

import { type ReactNode, useState } from "react";

import type { CategoryNode } from "@/lib/api-types";

import { CategoryList } from "../_components/category-list";
import { CategoryPanel } from "../_components/category-panel";

/** Cột danh mục cạnh banner. Rê vào nhóm nào thì bảng con của nhóm đó hiện đè lên banner. */
export function HeroMenu({ categories, children }: { categories: CategoryNode[]; children: ReactNode }) {
  const [active, setActive] = useState<CategoryNode | null>(null);
  return (
    <div className="relative flex items-stretch gap-2.5" onMouseLeave={() => setActive(null)}>
      <CategoryList categories={categories} activeId={active?.id} onHover={setActive} className="hidden w-[232px] shrink-0 rounded-lg lg:block" />
      {children}
      {active && (
        <div className="absolute inset-y-0 right-0 left-[232px] z-20 hidden overflow-hidden rounded-r-lg border-l shadow-pop lg:block">
          <CategoryPanel key={active.id} category={active} />
        </div>
      )}
    </div>
  );
}
