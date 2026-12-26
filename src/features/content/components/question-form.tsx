"use client";

import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import type { ApiError } from "@/lib/api-client";

type Props = {
  label: string;
  placeholder?: string;
  submitLabel: string;
  onSend: (content: string) => Promise<unknown>;
  onCancel?: () => void;
  /** Ô viết vừa được khách bấm mở ra thì đưa con trỏ vào luôn */
  autoFocus?: boolean;
};

const MAX_LENGTH = 1000;

/** Một ô viết câu hỏi hoặc câu trả lời, khách và nhân viên dùng chung. */
export function QuestionForm({ label, placeholder, submitLabel, onSend, onCancel, autoFocus }: Props) {
  const [content, setContent] = useState("");
  const send = useMutation<unknown, ApiError, string>({ mutationFn: onSend, onSuccess: () => setContent("") });
  const error = send.error?.fields[0]?.message ?? send.error?.message;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    send.mutate(content.trim());
  };
  return (
    <form onSubmit={submit} aria-label={label} className="flex flex-col gap-2">
      <textarea
        aria-label={label}
        placeholder={placeholder}
        rows={2}
        autoFocus={autoFocus}
        maxLength={MAX_LENGTH}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        className="w-full rounded-md border border-input bg-card px-3 py-2 text-base md:text-sm"
      />
      {error && (
        <p role="alert" className="text-[13px] text-buy">
          {error}
        </p>
      )}
      <span className="flex gap-2">
        <Button type="submit" size={onCancel ? "sm" : "default"} disabled={send.isPending || !content.trim()}>
          {send.isPending ? "Đang gửi" : submitLabel}
        </Button>
        {onCancel && (
          <Button variant="plain" size="sm" onClick={onCancel}>
            Thôi
          </Button>
        )}
      </span>
    </form>
  );
}
