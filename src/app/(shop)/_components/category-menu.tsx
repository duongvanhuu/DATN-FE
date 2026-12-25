"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import type { CategoryNode } from "@/lib/api-types";

import { CategoryList } from "./category-list";
import { CategoryPanel } from "./category-panel";

/** Nút "Danh mục" trên đầu trang, chỉ có ở máy tính. Điện thoại vào trang /danh-muc bằng thanh đáy. */
export function CategoryMenu({ categories }: { categories: CategoryNode[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(categories[0]);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={buttonVariants({ className: "hidden h-11 bg-primary-dark px-3 hover:bg-[#043a2a] lg:inline-flex" })}>
        <Menu size={20} strokeWidth={2.2} />
        Danh mục
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-[#14201b]/45 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 top-[117px] z-40 mx-auto flex w-[min(1180px,100%-20px)] items-stretch overflow-hidden rounded-lg shadow-pop outline-none">
          <Dialog.Title className="sr-only">Danh mục sản phẩm</Dialog.Title>
          <CategoryList categories={categories} activeId={active?.id} onHover={setActive} onNavigate={close} className="w-[232px] shrink-0 border-r" />
          <div className="min-w-0 flex-1">{active && <CategoryPanel key={active.id} category={active} onNavigate={close} />}</div>
          <Dialog.Close aria-label="Đóng danh mục" className="absolute top-2 right-2 rounded-md p-1.5 text-muted-foreground hover:bg-primary-soft">
            <X size={18} />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
