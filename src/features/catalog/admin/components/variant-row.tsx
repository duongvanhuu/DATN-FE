"use client";

import { cn } from "cn";
import { useState } from "react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { SelectField, TextField } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { useWarehouses } from "@/features/inventory/admin/hooks";
import type { AdminVariant } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

import { useCustomerGroups } from "../hooks";
import { asAmount, asNumber, type ProductFormValues, suggestSku } from "../product-form-values";

const COLUMNS = [
  { name: "price", label: "Giá bán", options: asAmount },
  { name: "compareAtPrice", label: "Giá gạch", options: asNumber },
  { name: "minOrderQty", label: "Mua từ", options: asNumber },
  { name: "orderMultiple", label: "Bội số", options: asNumber },
  { name: "weightGram", label: "Khối lượng", options: asAmount },
] as const;

/** Một loại hàng: hàng trên là các ô hay sửa, mở ra mới thấy giá sỉ, mã nhà sản xuất, tồn đầu kỳ. */
export function VariantRow({ index, name, stock }: { index: number; name: string | null; stock?: AdminVariant }) {
  const [isOpen, setOpen] = useState(false);
  const { register, control, formState } = useFormContext<ProductFormValues>();
  const [code, optionValues] = useWatch({ control, name: ["code", `variants.${index}.optionValues`] });
  const errors = formState.errors.variants?.[index];
  // Lỗi của ô đang bị giấu trong phần chi tiết cũng phải hiện ra
  const messages = errors ? Object.values(errors).flatMap(collectMessages) : [];
  const cell = (hasError: boolean) => cn("h-9 w-full min-w-0 [appearance:textfield] rounded-sm border border-input px-1.5 tabular-nums", hasError && "border-buy");
  const label = name ?? "sản phẩm";
  return (
    <>
      <tr className="border-t">
        {name !== null && <td className="font-medium whitespace-nowrap">{name}</td>}
        <td>
          <input aria-label={`SKU của ${label}`} placeholder={suggestSku(code, optionValues ?? [])} className={cn(cell(!!errors?.sku), "min-w-28")} {...register(`variants.${index}.sku`)} />
        </td>
        {COLUMNS.map((column) => (
          <td key={column.name}>
            <input type="number" min={0} aria-label={`${column.label} của ${label}`} className={cn(cell(!!errors?.[column.name]), "text-right")} {...register(`variants.${index}.${column.name}`, column.options)} />
          </td>
        ))}
        <td className="text-right tabular-nums" title={stock ? `Trong kho ${stock.onHand}, khách đang giữ ${stock.reserved}` : undefined}>
          {stock ? formatNumber(stock.available) : "Mới"}
        </td>
        <td className="text-center">
          <input type="checkbox" aria-label={`Bán ${label}`} className="size-4 accent-primary" {...register(`variants.${index}.isActive`)} />
        </td>
        <td className="text-right">
          <Button variant="link" size="inline" onClick={() => setOpen(!isOpen)} aria-expanded={isOpen}>
            {isOpen ? "Thu lại" : "Chi tiết"}
          </Button>
        </td>
      </tr>
      {messages.length > 0 && (
        <tr>
          <td colSpan={10} className="text-[13px] text-buy">
            {[...new Set(messages)].join(". ")}
          </td>
        </tr>
      )}
      {isOpen && (
        <tr>
          <td colSpan={10}>
            <VariantDetails index={index} stock={stock} />
          </td>
        </tr>
      )}
    </>
  );
}

function collectMessages(error: unknown): string[] {
  if (typeof error !== "object" || error === null) return [];
  if ("message" in error && typeof error.message === "string") return [error.message];
  return Object.entries(error).flatMap(([key, value]) => (key === "ref" ? [] : collectMessages(value)));
}

function VariantDetails({ index, stock }: { index: number; stock?: AdminVariant }) {
  const { register, control } = useFormContext<ProductFormValues>();
  const at = `variants.${index}` as const;
  return (
    <div className="mb-2 grid gap-5 rounded-md bg-muted p-4 lg:grid-cols-2">
      <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3">
        <TextField label="Mã hãng" required {...register(`${at}.mpn`)} />
        <TextField label="Mã vạch" required {...register(`${at}.barcode`)} />
        <TextField label="Đóng gói" required placeholder="Cuộn, khay" {...register(`${at}.packaging`)} />
        <TextField label="Số cái một gói" required type="number" min={1} {...register(`${at}.packageQuantity`, asNumber)} />
        <TextField label="Dài, cm" required type="number" min={0} {...register(`${at}.lengthCm`, asNumber)} />
        <TextField label="Rộng, cm" required type="number" min={0} {...register(`${at}.widthCm`, asNumber)} />
        <TextField label="Cao, cm" required type="number" min={0} {...register(`${at}.heightCm`, asNumber)} />
        {stock?.avgCost != null && (
          <p className="col-span-2 self-end pb-2 text-muted-foreground">
            Giá vốn đang là <b className="text-foreground">{formatMoney(stock.avgCost)}</b>
          </p>
        )}
      </div>
      <div className="flex flex-col gap-5">
        <PriceTiers index={index} control={control} />
        {!stock && <OpeningStockFields index={index} />}
      </div>
    </div>
  );
}

function PriceTiers({ index, control }: { index: number; control: ReturnType<typeof useFormContext<ProductFormValues>>["control"] }) {
  const { register } = useFormContext<ProductFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: `variants.${index}.priceTiers`, keyName: "key" });
  const price = useWatch({ control, name: `variants.${index}.price` });
  const tiers = useWatch({ control, name: `variants.${index}.priceTiers` }) ?? [];
  const groups = useCustomerGroups().data ?? [];
  const input = "h-9 min-w-0 rounded-sm border border-input bg-card px-2";
  return (
    <div>
      <p className="mb-1 font-medium">Giá sỉ</p>
      {fields.map((tier, i) => (
        <div key={tier.key} className="mb-1.5 flex flex-wrap items-center gap-2">
          từ
          <input type="number" min={1} aria-label={`Mức ${i + 1}, số lượng`} className={cn(input, "w-20 text-right")} {...register(`variants.${index}.priceTiers.${i}.minQuantity`, asAmount)} />
          cái, giá
          <input type="number" min={0} aria-label={`Mức ${i + 1}, giá`} className={cn(input, "w-24 text-right")} {...register(`variants.${index}.priceTiers.${i}.unitPrice`, asAmount)} />
          <select
            aria-label={`Mức ${i + 1}, nhóm khách`}
            className={input}
            value={tiers[i]?.customerGroupId ?? ""}
            {...register(`variants.${index}.priceTiers.${i}.customerGroupId`, asNumber)}
          >
            <option value="">Mọi khách</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
          <Button variant="link" size="inline" onClick={() => remove(i)}>
            Bỏ
          </Button>
          {(tiers[i]?.unitPrice ?? 0) >= price && price > 0 && <span className="text-[13px] text-buy">Không rẻ hơn giá bán</span>}
        </div>
      ))}
      <Button variant="link" size="inline" onClick={() => append({ customerGroupId: null, minQuantity: 10, unitPrice: price })}>
        Thêm mức giá
      </Button>
    </div>
  );
}

/** Loại mới thì nhập được số đang có. Loại đã có thì đổi tồn bằng phiếu kho, vì khách có thể vừa mua trong lúc form đang mở. */
function OpeningStockFields({ index }: { index: number }) {
  const { register, control, setValue } = useFormContext<ProductFormValues>();
  const warehouses = (useWarehouses(useCan("inventory.read")).data ?? []).filter((w) => w.isActive);
  const stock = useWatch({ control, name: `variants.${index}.openingStock` });
  if (warehouses.length === 0) return null;
  if (!stock) {
    return (
      <Button variant="link" size="inline" className="self-start" onClick={() => setValue(`variants.${index}.openingStock`, { warehouseId: warehouses[0].id, quantity: 0, unitCost: 0 }, { shouldDirty: true })}>
        Nhập số hàng đang có trong kho
      </Button>
    );
  }
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        <SelectField label="Kho" required {...register(`variants.${index}.openingStock.warehouseId`, asAmount)}>
          {warehouses.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </SelectField>
        <TextField label="Số lượng" required type="number" min={1} {...register(`variants.${index}.openingStock.quantity`, asAmount)} />
        <TextField label="Giá vốn một cái" required type="number" min={0} {...register(`variants.${index}.openingStock.unitCost`, asAmount)} />
      </div>
      <Button variant="link" size="inline" className="mt-1" onClick={() => setValue(`variants.${index}.openingStock`, undefined, { shouldDirty: true })}>
        Không nhập nữa
      </Button>
    </div>
  );
}
