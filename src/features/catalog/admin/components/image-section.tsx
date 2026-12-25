"use client";

import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/features/account/components/section";
import { uploadFile } from "@/lib/upload";

import type { ProductFormValues } from "../product-form-values";

/** Trang bán hàng chỉ hiện được ảnh ở hai nơi này, xem `images.remotePatterns` trong next.config.ts. */
const SHOWABLE = /^(https:\/\/res\.cloudinary\.com\/|\/(?![/\\]))/;

const SMALL_BUTTON = "inline-flex size-7 items-center justify-center rounded-sm border border-input bg-card hover:border-primary hover:text-primary disabled:opacity-40";

export function ImageSection() {
  const { control, register, clearErrors, formState } = useFormContext<ProductFormValues>();
  const { fields, append, remove, move } = useFieldArray({ control, name: "images", keyName: "key" });
  const variants = useWatch({ control, name: "variants" });
  const [link, setLink] = useState("");
  const add = (url: string) => {
    clearErrors("images");
    append({ url, alt: null, variantSku: null, sortOrder: fields.length });
  };

  const upload = useMutation({
    mutationFn: async (files: File[]) => {
      for (const file of files) add(await uploadFile(file, "PRODUCT_IMAGE")); // lần lượt, để ảnh đúng thứ tự đã chọn
    },
    onError: (error) => toast.error(error.message),
  });

  const addLink = () => {
    if (!SHOWABLE.test(link)) return void toast.error("Chỉ nhận ảnh ở res.cloudinary.com hoặc trong web, như /mau/ten-anh.webp");
    add(link);
    setLink("");
  };

  const errors = formState.errors.images;
  return (
    <Section
      title="Ảnh"
      description="Ảnh đầu tiên là ảnh đại diện. JPG, PNG hoặc WebP, tối đa 5 MB mỗi ảnh."
      action={
        <label className={buttonVariants({ variant: "outline", className: "cursor-pointer" })}>
          {upload.isPending ? "Đang tải lên" : "Tải ảnh lên"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={upload.isPending}
            className="sr-only"
            onChange={(e) => {
              upload.mutate([...(e.target.files ?? [])]);
              e.target.value = "";
            }}
          />
        </label>
      }
    >
      {errors?.message && <p className="mb-2 text-buy">{errors.message}</p>}
      <ul className="grid grid-cols-2 gap-3 empty:hidden sm:grid-cols-3 xl:grid-cols-4">
        {fields.map((image, i) => (
          <li key={image.key} className="rounded-md border p-2">
            <div className="relative aspect-square">
              <Image src={image.url} alt="" fill unoptimized className="object-contain" />
              {i === 0 && <span className="absolute top-0 left-0 rounded-sm bg-primary px-1.5 py-0.5 text-xs text-white">Đại diện</span>}
            </div>
            <input aria-label={`Mô tả ảnh ${i + 1}`} placeholder="Mô tả ảnh" className="mt-2 h-8 w-full rounded-sm border border-input px-2 text-[13px]" {...register(`images.${i}.alt`)} />
            {variants.length > 1 && (
              <select aria-label={`Ảnh ${i + 1} của loại`} className="mt-1.5 h-8 w-full rounded-sm border border-input px-1 text-[13px]" {...register(`images.${i}.variantSku`, { setValueAs: (v) => v || null })}>
                <option value="">Ảnh chung</option>
                {variants.map((v) => v.sku && <option key={v.sku}>{v.sku}</option>)}
              </select>
            )}
            {errors?.[i]?.url && <p className="mt-1 text-[13px] text-buy">{errors[i].url.message}</p>}
            {errors?.[i]?.variantSku && <p className="mt-1 text-[13px] text-buy">{errors[i].variantSku.message}</p>}
            <div className="mt-2 flex gap-1.5">
              <button type="button" aria-label="Đưa lên trước" disabled={i === 0} onClick={() => move(i, i - 1)} className={SMALL_BUTTON}>
                <ArrowLeft size={14} />
              </button>
              <button type="button" aria-label="Đưa ra sau" disabled={i === fields.length - 1} onClick={() => move(i, i + 1)} className={SMALL_BUTTON}>
                <ArrowRight size={14} />
              </button>
              <button type="button" aria-label={`Bỏ ảnh ${i + 1}`} onClick={() => remove(i)} className={`${SMALL_BUTTON} ml-auto`}>
                <X size={14} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <input aria-label="Đường dẫn ảnh" value={link} onChange={(e) => setLink(e.target.value)} placeholder="Hoặc dán đường dẫn ảnh" className="h-10 min-w-0 flex-1 rounded-md border border-input px-3" />
        <Button variant="plain" disabled={!link} onClick={addLink}>
          Thêm
        </Button>
      </div>
    </Section>
  );
}
