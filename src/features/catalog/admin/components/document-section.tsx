"use client";

import { useMutation } from "@tanstack/react-query";
import { useFieldArray, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/features/account/components/section";
import { uploadFile } from "@/lib/upload";

import type { ProductFormValues } from "../product-form-values";

const TYPES = { DATASHEET: "Datasheet", SCHEMATIC: "Sơ đồ mạch", SOURCE_CODE: "Mã nguồn", VIDEO: "Video", MANUAL: "Hướng dẫn" };
const INPUT = "h-10 min-w-0 rounded-md border border-input bg-card px-2.5";

export function DocumentSection() {
  const { control, register, formState } = useFormContext<ProductFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: "documents", keyName: "key" });
  const upload = useMutation({
    mutationFn: async (file: File) => append({ type: "DATASHEET", title: file.name.replace(/\.pdf$/i, ""), url: await uploadFile(file, "DOCUMENT") }),
    onError: (error) => toast.error(error.message),
  });
  const errors = formState.errors.documents;
  return (
    <Section
      title="Tài liệu"
      action={
        <span className="flex gap-2">
          <label className={buttonVariants({ variant: "plain", className: "cursor-pointer" })}>
            {upload.isPending ? "Đang tải lên" : "Tải PDF"}
            <input
              type="file"
              accept="application/pdf"
              disabled={upload.isPending}
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) upload.mutate(file);
                e.target.value = "";
              }}
            />
          </label>
          <Button variant="plain" onClick={() => append({ type: "DATASHEET", title: "", url: "" })}>
            Dán đường dẫn
          </Button>
        </span>
      }
    >
      {fields.map((doc, i) => (
        <div key={doc.key} className="mb-2">
          <div className="grid gap-2 sm:grid-cols-[130px_1fr_1.5fr_auto]">
            <select aria-label="Loại tài liệu" className={INPUT} {...register(`documents.${i}.type`)}>
              {Object.entries(TYPES).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <input aria-label="Tên tài liệu" placeholder="Tên tài liệu" className={INPUT} {...register(`documents.${i}.title`)} />
            <input aria-label="Đường dẫn tài liệu" placeholder="https://" className={INPUT} {...register(`documents.${i}.url`)} />
            <Button variant="plain" onClick={() => remove(i)}>
              Bỏ
            </Button>
          </div>
          {errors?.[i] && <p className="mt-1 text-[13px] text-buy">{errors[i].title?.message ?? errors[i].url?.message}</p>}
        </div>
      ))}
    </Section>
  );
}
