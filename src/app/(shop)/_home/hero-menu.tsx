"use client";

import { type FocusEvent, type KeyboardEvent, type ReactNode, useState } from "react";

import type { CategoryNode } from "@/lib/api-types";

import { CategoryList, moveBetweenLists } from "../_components/category-list";
import { CategoryPanel } from "../_components/category-panel";

/** Cột danh mục cạnh banner. Rê chuột hoặc Tab vào nhóm nào thì bảng con của nhóm đó hiện đè lên banner, Esc để đóng. */
export function HeroMenu({ categories, children }: { categories: CategoryNode[]; children: ReactNode }) {
  const [active, setActive] = useState<CategoryNode | null>(null);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") setActive(null);
    else moveBetweenLists(event);
  }

  /** Tab sang banner hoặc ra khỏi khối này thì đóng, không thì bảng che mất chỗ vừa tới. */
  function onBlur({ relatedTarget }: FocusEvent) {
    const stays = relatedTarget instanceof Element && relatedTarget.closest("[data-category-list], [data-category-panel]");
    if (!stays) setActive(null);
  }

  return (
    <div className="relative flex items-stretch gap-2.5" onMouseLeave={() => setActive(null)} onKeyDown={onKeyDown} onBlur={onBlur}>
      <CategoryList categories={categories} activeId={active?.id} onHover={setActive} className="hidden w-[232px] shrink-0 rounded-lg lg:block" />
      {children}
      {active && (
        <div className="animate-in fade-in slide-in-from-left-1.5 absolute inset-y-0 right-0 left-[232px] z-20 hidden overflow-hidden rounded-r-lg border-l shadow-pop duration-150 lg:block">
          <CategoryPanel key={active.id} category={active} />
        </div>
      )}
    </div>
  );
}
