"use client";

import { cn } from "cn";
import { type ReactNode, useState } from "react";

import { buttonVariants } from "./button";

type Props = {
  accept: string;
  multiple?: boolean;
  /** Tên của ô, cho trình đọc màn hình */
  label: string;
  buttonLabel: string;
  /** Loại file, dung lượng tối đa */
  hint: ReactNode;
  error?: string | null;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
};

/** Ô kéo thả file. Bấm hoặc dùng bàn phím cũng chọn được, vì điện thoại không kéo thả. */
export function FileDrop({ accept, multiple, label, buttonLabel, hint, error, disabled, onFiles }: Props) {
  const [isOver, setOver] = useState(false);
  return (
    <div>
      <label
        onDragOver={(event) => {
          event.preventDefault(); // không chặn thì trình duyệt mở luôn file đó
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setOver(false);
          if (!disabled) onFiles([...event.dataTransfer.files]);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-input px-4 py-7 text-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
          isOver && "border-primary bg-primary-soft",
          error && "border-buy",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <span className={buttonVariants({ variant: "outline" })}>{buttonLabel}</span>
        <span className="max-md:hidden">hoặc kéo thả vào đây</span>
        <span className="text-[13px] text-muted-foreground">{hint}</span>
        <input
          type="file"
          aria-label={label}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            onFiles([...(event.target.files ?? [])]);
            event.target.value = ""; // để chọn lại đúng file vừa sửa vẫn nhận ra
          }}
        />
      </label>
      {error && (
        <p role="alert" className="mt-1.5 text-buy">
          {error}
        </p>
      )}
    </div>
  );
}
