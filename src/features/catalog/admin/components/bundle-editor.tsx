"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { QuantityField } from "@/components/ui/quantity-field";
import { FormError } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { AdminProduct, AdminVariant, BundlePart } from "@/lib/api-types";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { bundleProblem, isSameBundle, whyNotInBundle } from "../bundle";
import { useAdminProduct, useSaveBundleItems } from "../hooks";
import { ProductSearch } from "./product-search";

const MAX_PARTS = 200;
const PART_QUANTITY = { minOrderQty: 1, orderMultiple: 1 };

/** Sản phẩm này là một bộ đóng sẵn nhiều món. Khác nhãn và hàng liên quan, ở đây sửa xong mới bấm lưu: thiếu một món thì bộ đang bán sai. */
export function BundleEditor({ product, canWrite }: { product: AdminProduct; canWrite: boolean }) {
  const { bundleItems: saved, variants } = product;
  const [parts, setParts] = useState(saved);
  const [isOpen, setOpen] = useState(saved.length > 0);
  const { mutate, isPending, error, reset } = useSaveBundleItems(product.id);
  const isDirty = !isSameBundle(parts, saved);
  useLeaveWarning(isDirty);

  const change = (next: BundlePart[]) => {
    reset();
    setParts(next);
  };
  const save = () => mutate(parts, { onSuccess: () => setOpen(parts.length > 0) });

  if (!isOpen) {
    return (
      <Section
        title="Bộ kit"
        description="Dành cho sản phẩm là một bộ đóng sẵn nhiều món đang bán lẻ, như bộ học Arduino. Kho sẽ trừ đúng từng món bên trong."
        action={
          canWrite && (
            <Button variant="outline" onClick={() => setOpen(true)}>
              Ghép thành bộ kit
            </Button>
          )
        }
      />
    );
  }
  return (
    <Section title="Bộ kit: các món bên trong" description="Bộ kit không có tồn riêng. Bán được mấy bộ là tính từ tồn của các món này, trong cùng một kho.">
      <fieldset disabled={!canWrite || isPending} className="flex flex-col gap-5">
        {variants
          .filter((variant) => variant.isActive || parts.some((part) => part.bundleVariantId === variant.id))
          .map((variant) => (
            <Contents
              key={variant.id}
              productId={product.id}
              variant={variant}
              heading={variants.length > 1 ? `Loại ${variant.name ?? variant.sku}` : null}
              parts={parts.filter((part) => part.bundleVariantId === variant.id)}
              canAdd={parts.length < MAX_PARTS}
              onChange={(own) => change([...parts.filter((part) => part.bundleVariantId !== variant.id), ...own])}
            />
          ))}
        <FormError>{error && (bundleProblem(error.fields, parts) ?? error.message)}</FormError>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={!isDirty || isPending} onClick={save}>
            {isPending ? "Đang lưu" : "Lưu bộ kit"}
          </Button>
          {isDirty ? (
            <Button variant="link" size="inline" onClick={() => change(saved)}>
              Bỏ các thay đổi
            </Button>
          ) : (
            saved.length === 0 && (
              <Button variant="link" size="inline" onClick={() => setOpen(false)}>
                Thôi, không phải bộ kit
              </Button>
            )
          )}
          {isDirty && parts.length === 0 && <span className="text-muted-foreground">Lưu khi không còn món nào thì sản phẩm về lại hàng thường, phải nhập tồn riêng.</span>}
        </div>
      </fieldset>
    </Section>
  );
}

type ContentsProps = {
  productId: number;
  variant: AdminVariant;
  heading: string | null;
  parts: BundlePart[];
  canAdd: boolean;
  onChange: (parts: BundlePart[]) => void;
};

/** Các món của một loại. Bộ có nhiều loại, như cơ bản và nâng cao, thì mỗi loại một danh sách riêng. */
function Contents({ productId, variant, heading, parts, canAdd, onChange }: ContentsProps) {
  const [pickedId, setPickedId] = useState<number | null>(null);
  const has = (id: number) => parts.some((part) => part.componentVariantId === id);
  const add = (component: AdminProduct, { id, sku, name }: AdminVariant) => {
    setPickedId(null);
    if (has(id)) return;
    onChange([...parts, { bundleVariantId: variant.id, componentVariantId: id, quantity: 1, sku, name: component.name, variantName: name, slug: component.slug }]);
  };
  return (
    <div>
      {heading && <h3 className="mb-1.5 font-medium">{heading}</h3>}
      {parts.length > 0 && (
        <ul className="mb-3 divide-y border-y">
          {parts.map((part) => (
            <li key={part.componentVariantId} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2">
              <span className="min-w-0 flex-1 basis-56 leading-snug">
                {part.name}
                <span className="block text-[13px] text-muted-foreground">{[part.variantName, part.sku].filter(Boolean).join(", ")}</span>
              </span>
              <QuantityField
                value={part.quantity}
                rule={PART_QUANTITY}
                max={1000}
                label={`Số lượng ${part.sku} trong một bộ`}
                onChange={(quantity) => onChange(parts.map((other) => (other === part ? { ...part, quantity } : other)))}
              />
              <button type="button" aria-label={`Bỏ ${part.sku}`} onClick={() => onChange(parts.filter((other) => other !== part))} className="inline-flex size-9 items-center justify-center rounded-md hover:text-buy">
                <X size={17} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {canAdd && (pickedId ? <VariantPicker key={pickedId} productId={pickedId} bundleId={productId} has={has} onPick={add} onCancel={() => setPickedId(null)} /> : <ProductSearch label="Thêm món" exclude={[productId]} onPick={({ id }) => setPickedId(id)} />)}
    </div>
  );
}

type PickerProps = { productId: number; bundleId: number; has: (variantId: number) => boolean; onPick: (product: AdminProduct, variant: AdminVariant) => void; onCancel: () => void };

/** Kho xuất theo từng loại, nên chọn sản phẩm xong phải chọn loại. */
function VariantPicker({ productId, bundleId, has, onPick, onCancel }: PickerProps) {
  const { data: product, error } = useAdminProduct(productId);
  const refusal = product && whyNotInBundle(product, bundleId);
  return (
    <div className="rounded-md border p-3">
      {error ? <p className="text-buy">{error.message}</p> : refusal ? <p className="text-buy">{refusal}</p> : product ? <p className="font-medium">{product.name}</p> : <p className="text-muted-foreground">Đang tải</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {product &&
          !refusal &&
          product.variants
            .filter((variant) => variant.isActive)
            .map((variant) => (
              <Button key={variant.id} variant="plain" size="sm" disabled={has(variant.id)} onClick={() => onPick(product, variant)}>
                {has(variant.id) ? `${variant.name ?? variant.sku}, đã có` : (variant.name ?? `Thêm ${variant.sku}`)}
              </Button>
            ))}
        <Button variant="link" size="inline" className="px-1 text-[13px]" onClick={onCancel}>
          Chọn món khác
        </Button>
      </div>
    </div>
  );
}
