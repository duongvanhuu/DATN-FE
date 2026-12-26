"use client";

import { useMutation } from "@tanstack/react-query";
import { cn } from "cn";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";

import { uploadFile, type UploadPurpose } from "@/lib/upload";

type Props = {
  label: string;
  hint?: string;
  purpose: UploadPurpose;
  max: number;
  urls: string[];
  onChange: (urls: string[]) => void;
  /** Đang tải thì chưa cho gửi form, không thì ảnh tới sau bị bỏ lại */
  onBusyChange?: (isBusy: boolean) => void;
};

const TILE = "size-18 shrink-0 rounded-md border";

/** Vài ảnh gửi kèm yêu cầu trả hàng, phiếu hỗ trợ. Ảnh tải lên ngay khi chọn. */
export function PhotoPicker({ label, hint, purpose, max, urls, onChange, onBusyChange }: Props) {
  const upload = useMutation({
    mutationFn: async (files: File[]) => {
      let next = urls;
      for (const file of files) {
        next = [...next, await uploadFile(file, purpose)];
        onChange(next); // hiện từng ảnh, một ảnh hỏng thì các ảnh trước vẫn còn
      }
    },
    onMutate: () => onBusyChange?.(true),
    onError: (error) => void toast.error(error.message),
    onSettled: () => onBusyChange?.(false),
  });
  const left = max - urls.length;
  const pick = (files: File[]) => {
    if (files.length > left) toast.info(`Chỉ gửi được ${max} ảnh, lấy ${left} ảnh đầu`);
    upload.mutate(files.slice(0, left));
  };
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1 font-medium">
        {label} <span className="font-normal text-muted-foreground">(không bắt buộc)</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {urls.map((url, i) => (
          <span key={url} className="relative">
            <Image src={url} alt={`Ảnh ${i + 1}`} width={72} height={72} unoptimized className={cn(TILE, "object-cover")} />
            <button
              type="button"
              aria-label={`Bỏ ảnh ${i + 1}`}
              disabled={upload.isPending}
              onClick={() => onChange(urls.filter((other) => other !== url))}
              className="absolute -top-1.5 -right-1.5 inline-flex size-6 items-center justify-center rounded-full border border-input bg-card hover:border-buy hover:text-buy disabled:opacity-40"
            >
              <X size={13} />
            </button>
          </span>
        ))}
        {left > 0 && (
          <label
            className={cn(
              TILE,
              "flex cursor-pointer flex-col items-center justify-center gap-1 border-dashed border-input text-[13px] hover:border-primary hover:text-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
              upload.isPending && "cursor-wait opacity-60",
            )}
          >
            <ImagePlus size={18} aria-hidden="true" />
            {upload.isPending ? "Đang tải" : "Thêm"}
            <input
              type="file"
              aria-label={label}
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={upload.isPending}
              className="sr-only"
              onChange={(event) => {
                pick([...(event.target.files ?? [])]);
                event.target.value = "";
              }}
            />
          </label>
        )}
      </div>
      <p className="mt-1 text-[13px] text-muted-foreground">{hint ?? `Tối đa ${max} ảnh, mỗi ảnh 5 MB`}</p>
    </div>
  );
}
