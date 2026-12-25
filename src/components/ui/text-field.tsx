"use client";

import { cn } from "cn";
import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, type ReactNode, useId, useState } from "react";

type FieldProps = {
  label: string;
  error?: string;
  hint?: ReactNode;
};

type ControlProps = { id: string; className: string; "aria-invalid"?: true; "aria-describedby"?: string };

/** Nhãn ở trên, lời nhắc hoặc lỗi ở dưới, dùng chung cho mọi kiểu ô nhập. */
function Field({ label, error, hint, required, className, children }: FieldProps & { required?: boolean; className?: string; children: (control: ControlProps) => ReactNode }) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
        {!required && <span className="font-normal text-muted-foreground"> (không bắt buộc)</span>}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": note ? noteId : undefined,
        // Chữ 16px trên điện thoại: nhỏ hơn thì iPhone tự phóng to trang khi bấm vào ô
        className: cn("w-full min-w-0 rounded-md border border-input bg-card px-3 text-base disabled:bg-muted disabled:text-muted-foreground md:text-sm", error && "border-buy"),
      })}
      {note && (
        <p id={noteId} className={cn("mt-1 text-[13px]", error ? "text-buy" : "text-muted-foreground")}>
          {note}
        </p>
      )}
    </div>
  );
}

type TextFieldProps = ComponentProps<"input"> &
  FieldProps & {
    /** Nút nằm cùng hàng với ô nhập, ví dụ "Gửi mã". */
    action?: ReactNode;
  };

/** Dùng với React Hook Form: `<TextField label="Email" error={errors.email?.message} {...register("email")} />`. */
export function TextField({ label, error, hint, action, className, ...input }: TextFieldProps) {
  return (
    <Field label={label} error={error} hint={hint} required={input.required} className={className}>
      {(control) => (
        <div className="flex gap-2">
          <input {...input} {...control} className={cn(control.className, "h-11")} />
          {action}
        </div>
      )}
    </Field>
  );
}

export function PasswordField(props: Omit<TextFieldProps, "type" | "action">) {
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

/** Ô chọn có sẵn của trình duyệt: điện thoại mở bảng cuộn quen tay, máy tính gõ chữ đầu là nhảy tới. */
export function SelectField({ label, error, hint, className, ...select }: ComponentProps<"select"> & FieldProps) {
  return (
    <Field label={label} error={error} hint={hint} required={select.required} className={className}>
      {(control) => <select {...select} {...control} className={cn(control.className, "h-11")} />}
    </Field>
  );
}

export function TextAreaField({ label, error, hint, className, ...textarea }: ComponentProps<"textarea"> & FieldProps) {
  return (
    <Field label={label} error={error} hint={hint} required={textarea.required} className={className}>
      {(control) => <textarea rows={3} {...textarea} {...control} className={cn(control.className, "py-2")} />}
    </Field>
  );
}

/** Lỗi chung của cả form, khi không thuộc về ô nào. */
export function FormError({ children, className }: { children: string | null | undefined; className?: string }) {
  return (
    <p role="alert" className={cn("rounded-md bg-buy-soft px-3 py-2 text-[#8f150d]", className, !children && "hidden")}>
      {children}
    </p>
  );
}
