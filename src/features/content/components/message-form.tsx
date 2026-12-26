"use client";

import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { PhotoPicker } from "@/components/ui/photo-picker";
import { FormError, TextAreaField } from "@/components/ui/text-field";
import type { ApiError } from "@/lib/api-client";
import type { MessageInput } from "@/lib/api-types";

import { MAX_MESSAGE, MAX_PHOTOS } from "../support";

type Props = {
  label: string;
  hint?: string;
  onSend: (body: MessageInput) => Promise<unknown>;
  /** Gửi được hay không cũng tải lại: không gửi được thường vì yêu cầu vừa bị đóng. */
  onSettled: () => Promise<unknown>;
};

/** Viết thêm vào một cuộc trao đổi, khách và nhân viên dùng chung. */
export function MessageForm({ label, hint, onSend, onSettled }: Props) {
  const [content, setContent] = useState("");
  const [urls, setUrls] = useState<string[]>([]);
  const [isUploading, setUploading] = useState(false);
  const [isEmpty, setEmpty] = useState(false);
  const send = useMutation<unknown, ApiError, MessageInput>({
    mutationFn: onSend,
    onSuccess: () => {
      setContent("");
      setUrls([]);
    },
    onSettled,
  });
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setEmpty(!content.trim());
    if (content.trim()) send.mutate({ content: content.trim(), attachmentUrls: urls });
  };
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Viết tin nhắn" className="flex flex-col gap-3 rounded-lg bg-card p-4 md:p-5">
      <TextAreaField
        label={label}
        required
        rows={4}
        maxLength={MAX_MESSAGE}
        value={content}
        hint={hint}
        error={isEmpty ? "Chưa có nội dung" : undefined}
        onChange={(event) => {
          setContent(event.target.value);
          setEmpty(false);
        }}
      />
      <PhotoPicker label="Ảnh kèm theo" purpose="SUPPORT_IMAGE" max={MAX_PHOTOS} urls={urls} onChange={setUrls} onBusyChange={setUploading} />
      <FormError>{send.error?.message}</FormError>
      <Button type="submit" className="self-start" disabled={send.isPending || isUploading}>
        {send.isPending ? "Đang gửi" : "Gửi"}
      </Button>
    </form>
  );
}
