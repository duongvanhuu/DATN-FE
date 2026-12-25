"use client";

import { Drawer as Base } from "@base-ui/react/drawer";
import { X } from "lucide-react";
import type { ReactNode } from "react";

export const Drawer = Base.Root;
export const DrawerTrigger = Base.Trigger;
export const DrawerClose = Base.Close;

/** Bảng trượt từ dưới lên, vuốt xuống để đóng. Dùng trên điện thoại cho bộ lọc và chọn loại hàng. */
export function DrawerContent({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <Base.Portal>
      <Base.Backdrop className="fixed inset-0 z-40 bg-[#14201b]/45 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <Base.Viewport className="fixed inset-0 z-40 flex items-end">
        <Base.Popup className="flex max-h-[85dvh] w-full translate-y-(--drawer-swipe-movement-y) flex-col rounded-t-xl bg-card transition-transform duration-300 outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:transition-none">
          <div className="flex items-center justify-between border-b py-1.5 pr-1.5 pl-3.5">
            <Base.Title className="text-base font-bold">{title}</Base.Title>
            <Base.Close aria-label="Đóng" className="inline-flex size-11 items-center justify-center">
              <X size={20} />
            </Base.Close>
          </div>
          <Base.Content className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</Base.Content>
          {footer && <div className="flex gap-2 border-t p-3 pb-[max(12px,env(safe-area-inset-bottom))]">{footer}</div>}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}
