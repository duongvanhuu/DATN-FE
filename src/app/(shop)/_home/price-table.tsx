"use client";

import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import { Check } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";

import { ResistorIcon } from "@/components/resistor-icon";
import { Button } from "@/components/ui/button";
import { useOffers } from "@/features/catalog/hooks";
import { unitPriceFor } from "@/features/catalog/pricing";
import { useAddToCart } from "@/features/order/components/add-to-cart-button";
import type { Variant, VariantOffer } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { toValidQuantity } from "@/lib/quantity";
import { bandColors } from "@/lib/resistor-bands";

/** `rows` là các loại hiện trong bảng, `all` là mọi trị số để khách bấm thẳng tới, `product` là tên đầy đủ để biết có vẽ vạch màu không. */
export type PriceTab = { label: string; product: string; slug: string; rows: Variant[]; all: { label: string; sku: string }[] };

/** Bảng giá linh kiện bán theo trị số: thêm vào giỏ ngay tại chỗ, không phải mở từng trang. */
export function PriceTable({ tabs }: { tabs: PriceTab[] }) {
  return (
    <Tabs.Root defaultValue={tabs[0]?.slug} className="min-w-0 bg-card sm:rounded-b-lg">
      <Tabs.List className="no-scrollbar flex overflow-x-auto border-b">
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.slug}
            value={tab.slug}
            className="h-9 shrink-0 border-r px-4 text-[13px] font-medium hover:text-[#a84a00] data-active:bg-[#a84a00] data-active:text-white"
          >
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.slug} value={tab.slug}>
          <ul className="flex flex-wrap gap-[5px] px-3 py-3">
            {tab.all.map(({ label, sku }) => (
              <li key={sku}>
                <Link href={`/san-pham/${tab.slug}?sku=${sku}`} className="block rounded-md border border-[#c9d1cd] px-2 text-[13px] leading-[25px] hover:border-primary hover:text-primary max-sm:leading-8">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Rows tab={tab} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

function Rows({ tab }: { tab: PriceTab }) {
  const { data: offers } = useOffers(tab.rows.map((v) => v.id));
  const { addToCart, isPending, addedId } = useAddToCart();
  // Mốc sỉ của các trị số trong cùng một sản phẩm giống nhau, lấy của dòng đầu làm tên cột
  const steps = tab.rows[0]?.tiers.map((t) => t.minQuantity) ?? [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px] whitespace-nowrap tabular-nums [&_:is(td,th)]:px-1 [&_:is(td,th)]:first:pl-3 [&_:is(td,th)]:last:pr-3 sm:[&_:is(td,th)]:px-3 [&_th]:py-[7px] [&_th]:font-medium">
        <thead className="bg-primary-soft text-primary-dark">
          <tr className="text-right">
            <th scope="col" className="text-left">
              Loại
            </th>
            <th scope="col" className="sm:hidden">
              Đơn giá
            </th>
            <th scope="col" className="max-sm:hidden">
              Lẻ
            </th>
            {steps.map((step) => (
              <th key={step} scope="col" className="max-sm:hidden">
                Từ {formatNumber(step)}
              </th>
            ))}
            <th scope="col" className="max-sm:hidden">
              Trong kho
            </th>
            <th scope="col">Số lượng</th>
          </tr>
        </thead>
        <tbody>
          {tab.rows.map((variant) => (
            <Row
              key={variant.id}
              tab={tab}
              variant={variant}
              steps={steps}
              offer={offers?.find((o) => o.variantId === variant.id)}
              isPending={isPending}
              isAdded={addedId === variant.id}
              onAdd={(quantity, name) => addToCart({ variantId: variant.id, quantity, name: `${formatNumber(quantity)} ${name}` })}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

type RowProps = { tab: PriceTab; variant: Variant; steps: number[]; offer?: VariantOffer; isPending: boolean; isAdded: boolean; onAdd: (quantity: number, name: string) => void };

function Row({ tab, variant, steps, offer, isPending, isAdded, onAdd }: RowProps) {
  const [quantity, setQuantity] = useState(variant.tiers[0]?.minQuantity ?? variant.minOrderQty);
  const name = `${tab.label} ${variant.optionValues[0]}`;
  const colors = bandColors(tab.product, variant.optionValues[0] ?? "");
  const unitPrice = unitPriceFor(quantity, variant.price, variant.tiers);
  const cheaper = variant.tiers.find((tier) => tier.minQuantity > quantity && tier.unitPrice < unitPrice);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("quantity");
    if (!(input instanceof HTMLInputElement)) return;
    const valid = toValidQuantity(input.valueAsNumber, variant);
    input.value = String(valid);
    setQuantity(valid);
    onAdd(valid, name);
  }

  return (
    <tr className="h-[38px] border-t text-right max-sm:h-12">
      <td className="text-left">
        {colors && <ResistorIcon colors={colors} className="mr-2 inline-block align-[-2px]" />}
        <Link href={`/san-pham/${tab.slug}?sku=${variant.sku}`} className="font-medium hover:text-primary">
          {/* Điện thoại hẹp, tên nhóm đã có ở mục đang mở nên chỉ còn trị số, đủ chỗ cho nút Thêm */}
          <span className="max-sm:sr-only">{tab.label} </span>
          {variant.optionValues[0]}
        </Link>{" "}
        <span className="text-muted-foreground max-sm:hidden">{variant.sku}</span>
      </td>
      {/* Điện thoại không đủ chỗ cho từng cột mốc sỉ: một ô đổi theo số lượng đang gõ, kèm mốc rẻ hơn kế tiếp */}
      <td className="leading-tight sm:hidden">
        <b className="text-buy">{formatMoney(unitPrice)}</b>
        {cheaper && (
          <span className="block text-xs text-muted-foreground">
            từ {formatNumber(cheaper.minQuantity)}: {formatMoney(cheaper.unitPrice)}
          </span>
        )}
      </td>
      <td className="max-sm:hidden">{formatMoney(variant.price)}</td>
      {steps.map((step, i) => (
        <td key={step} className={cn("max-sm:hidden", i === steps.length - 1 && "font-bold text-buy")}>
          {formatMoney(unitPriceFor(step, variant.price, variant.tiers))}
        </td>
      ))}
      <td className="text-muted-foreground max-sm:hidden">{offer ? formatNumber(offer.available) : "…"}</td>
      <td>
        <form onSubmit={submit} className="flex justify-end gap-1.5 sm:gap-3">
          <input
            type="number"
            name="quantity"
            aria-label={`Số lượng ${name}`}
            min={variant.minOrderQty}
            step={variant.orderMultiple}
            defaultValue={quantity}
            onChange={(e) => setQuantity(Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : variant.minOrderQty)}
            className="h-7 w-[62px] rounded-md border border-input px-2 text-right max-sm:h-9 max-sm:w-[54px] max-sm:px-1.5"
          />
          <Button type="submit" size="sm" focusableWhenDisabled className="h-7 w-[62px] max-sm:h-9 max-sm:w-[54px]" disabled={isPending || offer?.isSellable === false}>
            {isAdded ? <Check size={16} strokeWidth={2.4} aria-label="Đã thêm" /> : "Thêm"}
          </Button>
        </form>
      </td>
    </tr>
  );
}
