"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Section } from "@/features/account/components/section";
import type { AdminProduct, Option } from "@/lib/api-types";

import { type ProductFormValues, variantsFor } from "../product-form-values";
import { VariantRow } from "./variant-row";

const MAX_OPTIONS = 3;
const MAX_VARIANTS = 100;

export function VariantSection({ product }: { product?: AdminProduct }) {
  const { control, setValue, getValues, clearErrors, formState } = useFormContext<ProductFormValues>();
  const [options, variants] = useWatch({ control, name: ["options", "variants"] });
  const errors = formState.errors;

  const changeOptions = (next: Option[], current = getValues("variants")) => {
    clearErrors(["options", "variants"]);
    setValue("options", next, { shouldDirty: true });
    setValue("variants", variantsFor(next, current), { shouldDirty: true });
  };

  // Bỏ cột giá trị của tuỳ chọn này trước, để các loại còn lại vẫn khớp đúng dòng cũ
  const removeOption = (at: number) =>
    changeOptions(
      options.filter((_, i) => i !== at),
      getValues("variants").map((v) => ({ ...v, optionValues: v.optionValues?.filter((_, i) => i !== at) })),
    );

  const fillDown = () => {
    clearErrors("variants");
    const [first, ...rest] = getValues("variants");
    const { price, compareAtPrice, minOrderQty, orderMultiple, weightGram } = first;
    setValue("variants", [first, ...rest.map((v) => ({ ...v, price, compareAtPrice, minOrderQty, orderMultiple, weightGram }))], { shouldDirty: true });
  };

  return (
    <Section
      title="Loại hàng và giá"
      action={
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={options.length > 0}
            onChange={(e) => changeOptions(e.target.checked ? [{ name: "", values: [] }] : [])}
            className="size-4 accent-primary"
          />
          Có nhiều loại để chọn
        </label>
      }
    >
      {options.map((option, i) => (
        <OptionEditor
          key={i}
          option={option}
          error={errors.options?.[i]?.name?.message ?? errors.options?.[i]?.values?.message}
          onChange={(next) => changeOptions(options.map((o, at) => (at === i ? next : o)))}
          onRename={(name) => setValue(`options.${i}.name`, name, { shouldDirty: true })}
          onRemove={() => removeOption(i)}
        />
      ))}
      {options.length > 0 && options.length < MAX_OPTIONS && (
        <Button variant="link" size="inline" className="mb-3" onClick={() => changeOptions([...options, { name: "", values: [] }])}>
          Thêm một kiểu chọn nữa
        </Button>
      )}
      {(errors.variants?.message ?? errors.variants?.root?.message) && <p className="mb-2 text-buy">{errors.variants?.message ?? errors.variants?.root?.message}</p>}
      {variants.length > MAX_VARIANTS && <p className="mb-2 text-buy">Tối đa {MAX_VARIANTS} loại, đang có {variants.length}. Tách thành nhiều sản phẩm.</p>}
      <div className="-mx-4 overflow-x-auto md:-mx-5">
        <table className="w-full min-w-[690px] text-left [&_td]:px-1 [&_td]:py-1 [&_td:first-child]:pl-4 [&_td:last-child]:pr-4 [&_th]:px-1 [&_th]:py-1.5 [&_th]:text-[13px] [&_th]:font-medium [&_th]:whitespace-nowrap [&_th]:text-muted-foreground [&_th:first-child]:pl-4 md:[&_td:first-child]:pl-5 md:[&_th:first-child]:pl-5">
          <thead>
            <tr>
              {options.length > 0 && <th scope="col">Loại</th>}
              <th scope="col">SKU</th>
              <th scope="col" className="w-24">Giá bán</th>
              <th scope="col" className="w-24">Giá gạch</th>
              <th scope="col" className="w-16">Mua từ</th>
              <th scope="col" className="w-16">Bội số</th>
              <th scope="col" className="w-16">Nặng, g</th>
              <th scope="col" className="w-14 text-right">Tồn</th>
              <th scope="col" className="w-10 text-center">Bán</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, i) => (
              <VariantRow
                key={variant.id ?? `new-${variant.optionValues?.join("|")}`}
                index={i}
                name={options.length > 0 ? variant.optionValues?.join(", ") || "Chưa có giá trị" : null}
                stock={product?.variants.find((v) => v.id === variant.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
      {variants.length > 1 && (
        <Button variant="plain" size="sm" className="mt-3 h-auto min-h-8 py-1 text-left whitespace-normal" onClick={fillDown}>
          Chép giá, số mua, khối lượng của dòng đầu xuống
        </Button>
      )}
    </Section>
  );
}

function OptionEditor({ option, error, onChange, onRename, onRemove }: { option: Option; error?: string; onChange: (next: Option) => void; onRename: (name: string) => void; onRemove: () => void }) {
  const [text, setText] = useState("");
  const input = "h-10 min-w-0 rounded-md border border-input bg-card px-2.5";
  // Dán cả cột từ Excel cũng được, mỗi dòng là một giá trị
  const add = (raw: string) => {
    const values = raw.split(/[\n\t;]+/).map((v) => v.trim());
    onChange({ ...option, values: [...new Set([...option.values, ...values.filter(Boolean)])] });
    setText("");
  };
  return (
    <div className="mb-3 rounded-md border p-3">
      <div className="flex flex-wrap items-start gap-2">
        <input aria-label="Tên kiểu chọn" value={option.name} onChange={(e) => onRename(e.target.value)} placeholder="Tên, như Trị số" className={`${input} w-40`} />
        <div className="flex min-w-0 flex-1 basis-60 flex-wrap items-center gap-1.5">
          {option.values.map((value) => (
            <span key={value} className="inline-flex h-8 items-center gap-1 rounded-sm bg-primary-soft pr-1 pl-2.5">
              {value}
              <button type="button" aria-label={`Bỏ ${value}`} onClick={() => onChange({ ...option, values: option.values.filter((v) => v !== value) })} className="inline-flex size-6 items-center justify-center hover:text-buy">
                <X size={14} />
              </button>
            </span>
          ))}
          <input
            aria-label={`Thêm giá trị cho ${option.name || "kiểu chọn"}`}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault(); // Enter ở đây là thêm giá trị, không phải lưu sản phẩm
              add(text);
            }}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text");
              if (!/[\n\t]/.test(pasted)) return;
              e.preventDefault();
              add(pasted);
            }}
            onBlur={() => text.trim() && add(text)}
            placeholder="Gõ giá trị rồi Enter"
            className={`${input} h-8 w-44`}
          />
        </div>
        <Button variant="link" size="inline" className="h-10" onClick={onRemove}>
          Bỏ
        </Button>
      </div>
      {error && <p className="mt-1 text-[13px] text-buy">{error}</p>}
    </div>
  );
}
