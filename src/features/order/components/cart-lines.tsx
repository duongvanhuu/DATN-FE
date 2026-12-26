"use client";

import { cn } from "cn";
import { Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import { ResistorIcon } from "@/components/resistor-icon";
import { Button } from "@/components/ui/button";
import { QuantityField } from "@/components/ui/quantity-field";
import type { Cart, CartLine } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { bandColors } from "@/lib/resistor-bands";

import { isBuyable, linesToOrder, maxQuantity, upsellFor } from "../cart";
import { useAddCartItem, useRemoveCartItem, useUpdateCartItem } from "../hooks";

/** Danh sách món trong giỏ. Máy tính là các cột thẳng hàng, điện thoại thì xếp chồng. */
export function CartLines({ cart, showFreeShipping }: { cart: Cart; showFreeShipping: boolean }) {
  const update = useUpdateCartItem();
  const buyable = cart.items.filter(isBuyable);
  const selected = linesToOrder(cart.items);
  const isAllSelected = buyable.length > 0 && selected.length === buyable.length;
  return (
    <section aria-label="Các món trong giỏ" className="rounded-lg bg-card">
      <div className="flex items-center justify-between gap-3 px-3 py-3 md:px-5">
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            checked={isAllSelected}
            disabled={buyable.length === 0}
            onChange={() => buyable.filter((line) => line.isSelected === isAllSelected).forEach(({ variantId }) => update.mutate({ variantId, isSelected: !isAllSelected }))}
            className="size-[18px] accent-primary"
          />
          Chọn tất cả
        </label>
        <span className="text-[13px] text-muted-foreground">
          Đã chọn {selected.length} trong {cart.items.length} món
        </span>
      </div>
      <ul>
        {cart.items.map((line) => (
          <Line key={line.variantId} line={line} />
        ))}
      </ul>
      {showFreeShipping && selected.length > 0 && cart.amountToFreeShipping !== null && <FreeShipping missing={cart.amountToFreeShipping} subtotal={cart.subtotal} />}
    </section>
  );
}

function Line({ line }: { line: CartLine }) {
  const update = useUpdateCartItem();
  const canBuy = isBuyable(line);
  const upsell = upsellFor(line);
  const { variantId, name } = line;
  const colors = bandColors(name, line.variantName ?? "");
  const unit = line.unit.toLowerCase();
  const setQuantity = (quantity: number) => update.mutate({ variantId, quantity });
  return (
    <li className="grid grid-cols-[18px_70px_minmax(0,1fr)_auto] items-start gap-x-3 border-t px-3 py-3 md:grid-cols-[18px_78px_minmax(0,1fr)_88px_150px_100px_32px] md:items-center md:px-5">
      {/* Ô tích chỉ 18px, nhãn bọc ngoài nới vùng bấm ra 42px mà không xô lệch các cột */}
      <label className="-m-3 mt-3 block p-3 md:-my-3">
        <input
          type="checkbox"
          aria-label={`Chọn ${name}`}
          checked={line.isSelected && canBuy}
          disabled={!canBuy}
          onChange={(e) => update.mutate({ variantId, isSelected: e.target.checked })}
          className="block size-[18px] accent-primary"
        />
      </label>
      <Link href={`/san-pham/${line.productSlug}`} tabIndex={-1} aria-hidden="true" className={cn("block overflow-hidden rounded-md border", !canBuy && "opacity-50")}>
        {line.imageUrl ? <Image src={line.imageUrl} alt="" width={78} height={78} className="aspect-square w-full object-cover" /> : <span className="block aspect-square bg-muted" />}
      </Link>
      <div className="min-w-0">
        <Link href={`/san-pham/${line.productSlug}`} className={cn("line-clamp-2 font-medium hover:text-primary", !canBuy && "text-muted-foreground")}>
          {name}
        </Link>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          {colors && <ResistorIcon colors={colors} className="mr-2 inline-block align-[-2px]" />}
          {[line.variantName, `mã ${line.sku}`].filter(Boolean).join(", ")}
        </p>
        {canBuy && line.orderMultiple > 1 && (
          <p className="text-[13px] text-muted-foreground">
            Bán theo bội số {line.orderMultiple} {unit}
          </p>
        )}
        {line.issues.map((issue) => (
          <p key={issue.code} className={cn("mt-1 text-[13px]", issue.code === "PRICE_CHANGED" ? "w-fit rounded-sm bg-[#fff3d1] px-1.5 py-0.5 text-[#6b4a00]" : "text-buy")}>
            {issue.message}
            {canBuy && issue.suggestedQuantity !== null && issue.suggestedQuantity !== line.quantity && (
              <SmallButton onClick={() => setQuantity(issue.suggestedQuantity ?? line.quantity)}>
                Đổi thành {formatNumber(issue.suggestedQuantity)}
              </SmallButton>
            )}
          </p>
        ))}
        {upsell && (
          <p className="mt-1 text-[13px] text-primary">
            Lấy {formatNumber(upsell.quantity)} {unit} còn {formatMoney(upsell.unitPrice)}/{unit},{" "}
            {upsell.extraCost > 0 ? `thêm ${formatMoney(upsell.extraCost)}` : `còn rẻ hơn ${formatMoney(-upsell.extraCost)}`}
            <SmallButton onClick={() => setQuantity(upsell.quantity)}>Đổi</SmallButton>
          </p>
        )}
      </div>
      <RemoveButton line={line} className="md:order-last" />
      <div className="col-span-2 col-start-3 mt-2 flex flex-wrap items-center justify-between gap-2 md:contents">
        {/* Điện thoại: đơn giá nằm riêng một dòng nhỏ, để dòng dưới còn chỗ cho ô số lượng và thành tiền */}
        <p className="leading-tight tabular-nums max-md:w-full max-md:text-[13px] max-md:text-muted-foreground md:text-right">
          <span className="md:hidden">Đơn giá </span>
          <span className="text-foreground">{formatMoney(line.unitPrice)}</span>
          {line.listPrice > line.unitPrice && (
            <s className="text-xs text-muted-foreground max-md:ml-1.5 md:block">
              <span className="sr-only">Giá niêm yết </span>
              {formatMoney(line.listPrice)}
            </s>
          )}
        </p>
        {canBuy ? <QuantityField value={line.quantity} onChange={setQuantity} rule={line} max={maxQuantity(line)} label={`Số lượng ${name}`} /> : <span className="hidden md:block" />}
        <b className={cn("text-right text-buy tabular-nums", !canBuy && "max-md:hidden")}>
          {canBuy && <span className="sr-only">Thành tiền </span>}
          {canBuy && formatMoney(line.lineTotal)}
        </b>
      </div>
    </li>
  );
}

const SmallButton = (props: { onClick: () => void; children: React.ReactNode }) => (
  <Button variant="outline" size="sm" className="ml-1.5 h-7 px-2 text-xs max-md:h-9 max-md:px-3" {...props} />
);

function RemoveButton({ line, className }: { line: CartLine; className?: string }) {
  const remove = useRemoveCartItem();
  const add = useAddCartItem();
  const { variantId, quantity, name } = line;
  return (
    <button
      type="button"
      aria-label={`Xoá ${name} khỏi giỏ`}
      data-remove-line
      onClick={(event) => {
        // Dòng này sắp biến mất: đưa tiêu điểm sang nút xoá của dòng kế, không thì người dùng bàn phím bị ném về đầu trang
        const row = event.currentTarget.closest("li");
        (row?.nextElementSibling ?? row?.previousElementSibling)?.querySelector<HTMLElement>("[data-remove-line]")?.focus();
        remove.mutate(variantId);
        toast(`Đã xoá ${name}`, {
          // Hết hàng thì backend không cho thêm lại
          action: isBuyable(line) ? { label: "Hoàn tác", onClick: () => add.mutate({ variantId, quantity }, { onError: (error) => toast.error(error.message) }) } : undefined,
        });
      }}
      className={cn("inline-flex size-11 items-center justify-center text-muted-foreground hover:text-buy max-md:-mt-2 max-md:-mr-2 md:size-8", className)}
    >
      <Trash2 size={18} strokeWidth={1.7} />
    </button>
  );
}

function FreeShipping({ missing, subtotal }: { missing: number; subtotal: number }) {
  return (
    <div className="flex items-center gap-3 border-t px-3 py-3 md:px-5">
      <Truck size={24} strokeWidth={1.7} className="shrink-0 text-primary" aria-hidden="true" />
      <div className="flex-1">
        {missing > 0 ? (
          <>
            Mua thêm <b className="text-buy">{formatMoney(missing)}</b> để được miễn phí giao hàng
          </>
        ) : (
          "Đơn này được miễn phí giao hàng"
        )}
        <div aria-hidden="true" className="mt-1.5 h-1.5 rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${(subtotal / (subtotal + missing)) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
