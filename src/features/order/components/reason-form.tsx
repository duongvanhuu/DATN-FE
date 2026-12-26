"use client";

import { type FormEvent, type ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextAreaField } from "@/components/ui/text-field";
import { focusOnMount } from "@/lib/focus-on-mount";

type Props = {
  title: string;
  description: ReactNode;
  /** Lý do hay gặp, bấm là điền vào ô */
  suggestions: string[];
  confirmLabel: string;
  isBusy: boolean;
  required?: boolean;
  maxLength?: number;
  onConfirm: (reason: string) => void;
  onClose: () => void;
};

/** Huỷ đơn, hoặc báo giao không được: việc cần một câu giải thích nên không dùng hộp hỏi lại có/không. */
export function ReasonForm({ title, description, suggestions, confirmLabel, isBusy, required = true, maxLength = 300, onConfirm, onClose }: Props) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (required && !reason.trim()) return setError("Chọn hoặc ghi một lý do");
    onConfirm(reason.trim());
  };
  return (
    <form
      ref={focusOnMount}
      tabIndex={-1}
      onSubmit={onSubmit}
      // Esc là "thôi", như mọi hộp hỏi lại khác trên web
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      noValidate
      aria-label={title}
      className="flex flex-col gap-3 rounded-lg border border-buy p-4"
    >
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="text-[13px] text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((text) => (
          <Button
            key={text}
            variant="plain"
            size="sm"
            aria-pressed={reason === text}
            className={reason === text ? "border-primary bg-primary-soft text-primary" : undefined}
            onClick={() => {
              setReason(text);
              setError(undefined);
            }}
          >
            {text}
          </Button>
        ))}
      </div>
      <TextAreaField
        label="Lý do"
        required={required}
        rows={2}
        maxLength={maxLength}
        value={reason}
        error={error}
        onChange={(event) => {
          setReason(event.target.value);
          setError(undefined);
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="buy" disabled={isBusy}>
          {confirmLabel}
        </Button>
        <Button variant="plain" onClick={onClose}>
          Thôi
        </Button>
      </div>
    </form>
  );
}
