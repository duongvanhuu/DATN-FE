"use client";

import { cn } from "cn";
import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, type ReactNode, useId, useState } from "react";

type Props = ComponentProps<"input"> & {
  label: string;
  error?: string;
  hint?: ReactNode;
  /** Nút nằm trong cùng hàng với ô nhập, ví dụ "Gửi mã". */
  action?: ReactNode;
};

/** Ô nhập có nhãn, lời nhắc và lỗi ngay dưới ô. Dùng với React Hook Form: `<TextField {...register("email")} />`. */
export function TextField({ label, error, hint, action, className, ...input }: Props) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
        {!input.required && <span className="font-normal text-muted-foreground"> (không bắt buộc)</span>}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? noteId : undefined}
          className={cn("h-11 w-full min-w-0 rounded-md border border-input bg-card px-3 text-base disabled:bg-muted disabled:text-muted-foreground md:text-sm", error && "border-buy")}
          {...input}
        />
        {action}
      </div>
      {note && (
        <p id={noteId} className={cn("mt-1 text-[13px]", error ? "text-buy" : "text-muted-foreground")}>
          {note}
        </p>
      )}
    </div>
  );
}

export function PasswordField(props: Omit<Props, "type" | "action">) {
  const [isShown, setShown] = useState(false);
  const Icon = isShown ? EyeOff : Eye;
  return (
    <TextField
      {...props}
      type={isShown ? "text" : "password"}
      action={
        <button type="button" onClick={() => setShown(!isShown)} aria-label={isShown ? "Ẩn mật khẩu" : "Hiện mật khẩu"} className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-input hover:border-primary hover:text-primary">
          <Icon size={18} />
        </button>
      }
    />
  );
}

/** Lỗi chung của cả form, khi không thuộc về ô nào. */
export function FormError({ children }: { children: string | null | undefined }) {
  return (
    <p role="alert" className={cn("rounded-md bg-buy-soft px-3 py-2 text-[#8f150d]", !children && "hidden")}>
      {children}
    </p>
  );
}
