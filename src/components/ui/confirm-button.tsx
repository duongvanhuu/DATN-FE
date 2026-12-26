"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import type { ComponentProps, ReactNode } from "react";

import { Button, buttonVariants } from "./button";

type Question = {
  title: string;
  description?: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
};

type ButtonProps = Pick<ComponentProps<typeof Button>, "variant" | "size" | "className" | "disabled"> & Question & { children: ReactNode };

/** Nút hỏi lại trước khi làm việc không lấy lại được, như xoá địa chỉ. */
export function ConfirmButton({ children, title, description, confirmLabel, onConfirm, ...button }: ButtonProps) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button {...button} />}>{children}</AlertDialog.Trigger>
      <Popup title={title} description={description} confirmLabel={confirmLabel} onConfirm={onConfirm} />
    </AlertDialog.Root>
  );
}

/** Như `ConfirmButton` nhưng do code mở, khi phải làm việc khác xong rồi mới hỏi. */
export function ConfirmDialog({ open, onClose, ...question }: Question & { open: boolean; onClose: () => void }) {
  return (
    <AlertDialog.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <Popup {...question} />
    </AlertDialog.Root>
  );
}

function Popup({ title, description, confirmLabel, onConfirm }: Question) {
  return (
    <AlertDialog.Portal>
      <AlertDialog.Backdrop className="fixed inset-0 z-40 bg-[#14201b]/45 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <AlertDialog.Popup className="pop-in fixed top-1/2 left-1/2 z-40 w-[min(400px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-lg bg-card p-5 shadow-pop outline-none">
        <AlertDialog.Title className="text-lg font-bold">{title}</AlertDialog.Title>
        {description && <AlertDialog.Description className="mt-1 text-muted-foreground">{description}</AlertDialog.Description>}
        <div className="mt-5 flex justify-end gap-2">
          <AlertDialog.Close className={buttonVariants({ variant: "plain" })}>Thôi</AlertDialog.Close>
          <AlertDialog.Close className={buttonVariants({ variant: "buy" })} onClick={onConfirm}>
            {confirmLabel}
          </AlertDialog.Close>
        </div>
      </AlertDialog.Popup>
    </AlertDialog.Portal>
  );
}
