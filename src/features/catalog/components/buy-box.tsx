"use client";

import { cn } from "cn";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useState } from "react";

import { ResistorIcon } from "@/components/resistor-icon";
import { Button } from "@/components/ui/button";
import { QuantityField } from "@/components/ui/quantity-field";
import { AddToCartLabel, useAddToCart } from "@/features/order/components/add-to-cart-button";
import type { ProductDetail, Variant, VariantOffer } from "@/lib/api-types";
import { discountPercent, formatMoney, formatNumber } from "@/lib/format";
import { toValidQuantity } from "@/lib/quantity";
import { bandColors } from "@/lib/resistor-bands";

import { useOffers } from "../hooks";
import { type CheaperStep, nextCheaperStep, priceSteps, type PriceStep, unitPriceFor } from "../pricing";
import { useVariant } from "../use-variant";
import { switchOption } from "../variants";
import { StockAlertForm } from "./stock-alert-form";

/** Khối mua hàng: giá theo số lượng, chọn loại, số lượng, hai nút mua. */
export function BuyBox({ product, initialOffers, hotline }: { product: ProductDetail; initialOffers: VariantOffer[]; hotline: string }) {
  const { variant, select } = useVariant(product.variants);
  const { data: offers = initialOffers } = useOffers(
    product.variants.map((v) => v.id),
    initialOffers,
  );
  const [typed, setTyped] = useState(1);
  const { addToCart, isPending, addedId } = useAddToCart();
  const router = useRouter();
  const [buttons, setButtons] = useState<HTMLElement | null>(null);
  const isPassed = useScrolledPast(buttons);
  if (!variant) return null;

  const offer = offers.find((o) => o.variantId === variant.id);
  const { price, tiers } = offer ?? variant;
  const quantity = toValidQuantity(typed, variant);
  const unitPrice = unitPriceFor(quantity, price, tiers);
  const steps = priceSteps(price, tiers, variant.minOrderQty);
  const discount = discountPercent(unitPrice, variant.compareAtPrice);
  const unit = product.unit.toLowerCase();
  const available = offer?.available ?? 0;
  const isDiscontinued = product.status === "DISCONTINUED";
  const isSellable = !isDiscontinued && !!offer?.isSellable;
  const canBuy = isSellable && quantity <= available && !isPending;
  const item = { variantId: variant.id, quantity, name: `${formatNumber(quantity)} ${unit} ${product.name}` };
  const buyNow = () => addToCart(item, () => router.push("/gio-hang"));
  const total = `${formatNumber(quantity)} ${unit}, ${formatMoney(unitPrice * quantity)}`;

  return (
    <section aria-label="Mua hàng" className="flex flex-col gap-4 bg-card px-4 pt-4 pb-4 md:rounded-lg">
      <div>
        <p className="flex flex-wrap justify-between gap-x-3 text-[13px] text-muted-foreground">
          {/* "Mã hàng" là mã của shop, đúng với chữ trong giỏ, email và hoá đơn. Mã in trên thân linh kiện thì gọi riêng là mã nhà sản xuất */}
          <span>
            Mã hàng <span className="font-medium text-foreground">{variant.sku}</span>
            {variant.mpn && variant.mpn !== variant.sku && (
              <>
                , mã nhà sản xuất <span className="font-medium text-foreground">{variant.mpn}</span>
              </>
            )}
          </span>
          {product.priceIncludesTax && <span>Giá đã gồm VAT</span>}
        </p>
        <p className="flex flex-wrap items-baseline gap-x-3">
          <b className="text-3xl leading-tight text-buy tabular-nums">{formatMoney(unitPrice)}</b>
          {discount > 0 && variant.compareAtPrice && (
            <>
              <s className="text-muted-foreground">{formatMoney(variant.compareAtPrice)}</s>
              <b className="bg-buy-soft px-1.5 text-[13px] text-[#b0170e]">-{discount}%</b>
            </>
          )}
        </p>
        {steps.length > 1 && <PriceSteps steps={steps} unit={unit} quantity={quantity} onPick={setTyped} />}
      </div>

      {product.options.map((option, index) => (
        <OptionPicker key={option.name} productName={product.name} option={option} index={index} variants={product.variants} offers={offers} current={variant} onPick={select} />
      ))}

      {isSellable ? (
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <b>Số lượng</b>
            <QuantityField value={quantity} onChange={setTyped} rule={variant} label={`Số lượng, đơn vị ${unit}`} />
            <span className="ml-auto text-[13px] text-muted-foreground">Còn {formatNumber(available)} tại kho</span>
            {variant.orderMultiple > 1 && (
              <span className="w-full text-[13px] text-muted-foreground">
                Bán từ {formatNumber(variant.minOrderQty)} {unit}, mỗi lần thêm {formatNumber(variant.orderMultiple)} {unit}
              </span>
            )}
            {quantity > available && (
              <span role="alert" className="w-full text-[13px] text-buy">
                Kho chỉ còn {formatNumber(available)} {unit}. Bớt số lượng hoặc gọi {hotline} để đặt thêm.
              </span>
            )}
            {quantity <= available && (
              <TierHint next={nextCheaperStep(quantity, price, tiers, variant, available)} quantity={quantity} unit={unit} saved={(price - unitPrice) * quantity} onPick={setTyped} />
            )}
          </div>
          <div ref={setButtons} className="flex gap-2 max-md:hidden">
            <Button variant="outline" className="h-[50px] flex-1 text-[15px]" focusableWhenDisabled disabled={!canBuy} onClick={() => addToCart(item)}>
              <AddToCartLabel isAdded={addedId === variant.id} />
            </Button>
            <Button variant="buy" className="h-[50px] flex-[1.2] flex-col gap-0 text-base leading-tight font-bold" focusableWhenDisabled disabled={!canBuy} onClick={buyNow}>
              Mua ngay
              <span className="text-xs font-normal">{total}</span>
            </Button>
          </div>
        </>
      ) : (
        <div className="rounded-md bg-muted px-4 py-3">
          <b>{isDiscontinued ? "Mặt hàng này đã ngừng bán" : product.variants.length > 1 ? "Loại này đang hết hàng" : "Món này đang hết hàng"}</b>
          {!isDiscontinued && <StockAlertForm key={variant.id} variantId={variant.id} />}
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            {isDiscontinued ? "Gọi" : "Cần gấp thì gọi"}{" "}
            <a href={`tel:${hotline}`} className="text-link underline">
              {hotline}
            </a>{" "}
            {isDiscontinued ? "để hỏi món thay thế, hoặc xem hàng cùng nhóm bên dưới." : "để hỏi ngày hàng về."}
          </p>
        </div>
      )}

      {isSellable && <StickyBar product={product} variant={variant} total={total} disabled={!canBuy} isAdded={addedId === variant.id} isPassed={isPassed} onAdd={() => addToCart(item)} onBuy={buyNow} />}
    </section>
  );
}

/** Điện thoại luôn có thanh mua ở đáy. Máy tính chỉ hiện khi khách đã cuộn qua hai nút ở trên. */
function StickyBar({ product, variant, total, disabled, isAdded, isPassed, onAdd, onBuy }: { product: ProductDetail; variant: Variant; total: string; disabled: boolean; isAdded: boolean; isPassed: boolean; onAdd: () => void; onBuy: () => void }) {
  const image = product.images[0];
  return (
    <div role="region" aria-label="Mua nhanh" className={cn("fixed inset-x-0 bottom-0 z-30 border-t bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(7_50_36/0.14)] md:transition-[translate,visibility] md:duration-200 md:ease-snap", !isPassed && "md:invisible md:translate-y-full")}>
      <div className="flex items-stretch md:mx-auto md:max-w-[1200px] md:items-center md:gap-3 md:px-3 md:py-2">
        {image && <Image src={image.url} alt="" width={46} height={46} className="size-[46px] object-cover max-md:hidden" />}
        <p className="min-w-0 flex-1 leading-snug max-md:hidden">
          <b className="block truncate font-medium">{product.name}</b>
          <span className="text-[13px] text-muted-foreground">
            {variant.name && `${variant.name}, `}
            {total}
          </span>
        </p>
        <Button variant="outline" className="h-[54px] flex-1 rounded-none border-0 max-md:active:scale-100 bg-primary-soft text-[15px] md:h-11 md:w-40 md:flex-none md:rounded-md md:border md:bg-card" focusableWhenDisabled disabled={disabled} onClick={onAdd}>
          <AddToCartLabel isAdded={isAdded} />
        </Button>
        <Button variant="buy" className="h-[54px] flex-[1.2] flex-col gap-0 rounded-none max-md:active:scale-100 text-[15px] leading-tight font-bold md:h-11 md:w-44 md:flex-none md:rounded-md" focusableWhenDisabled disabled={disabled} onClick={onBuy}>
          Mua ngay
          <span className="text-xs font-normal md:hidden">{total}</span>
        </Button>
      </div>
    </div>
  );
}

/** Bấm vào một mốc thì số lượng nhảy tới mốc đó. */
function PriceSteps({ steps, unit, quantity, onPick }: { steps: PriceStep[]; unit: string; quantity: number; onPick: (quantity: number) => void }) {
  return (
    <div role="group" aria-label="Giá theo số lượng" className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-md">
      {steps.map(({ from, to, unitPrice }) => {
        const isCurrent = quantity >= from && (to === null || quantity <= to);
        return (
          <button
            key={from}
            type="button"
            aria-pressed={isCurrent}
            onClick={() => onPick(from)}
            className={cn("bg-[#f6e3e1] px-1 py-1.5 text-xs leading-snug text-[#5a2320] hover:bg-[#f0d2cf]", isCurrent && "bg-buy text-white hover:bg-buy")}
          >
            {to === null ? `từ ${formatNumber(from)}` : `${formatNumber(from)} - ${formatNumber(to)}`} {unit}
            <b className="block text-[15px] tabular-nums">{formatMoney(unitPrice)}</b>
          </button>
        );
      })}
    </div>
  );
}

/** Mời mua thêm để được giá rẻ hơn. Hết mốc thì vẫn còn dòng chữ, để hai nút mua bên dưới không nhảy lên đúng lúc khách đang bấm. */
function TierHint({ next, quantity, unit, saved, onPick }: { next: CheaperStep | null; quantity: number; unit: string; saved: number; onPick: (quantity: number) => void }) {
  if (!next && saved <= 0) return null;
  return (
    <p className="flex min-h-10 w-full items-center gap-2 text-[13px] text-primary">
      {next ? (
        <>
          <span>
            Thêm {formatNumber(next.quantity - quantity)} {unit} để được giá <b>{formatMoney(next.unitPrice)}</b>/{unit}
            {next.extraCost < 0 && `, tổng tiền còn ít hơn ${formatMoney(-next.extraCost)}`}
          </span>
          <Button variant="outline" size="sm" className="px-2.5 max-md:h-10" onClick={() => onPick(next.quantity)}>
            Lấy {formatNumber(next.quantity)} {unit}
          </Button>
        </>
      ) : (
        `Đang được giá sỉ, rẻ hơn mua lẻ ${formatMoney(saved)}`
      )}
    </p>
  );
}

type OptionPickerProps = { productName: string; option: ProductDetail["options"][number]; index: number; variants: Variant[]; offers: VariantOffer[]; current: Variant; onPick: (variant: Variant) => void };

function OptionPicker({ productName, option, index, variants, offers, current, onPick }: OptionPickerProps) {
  return (
    <div role="group" aria-label={option.name}>
      <b className="mb-1.5 block">{option.name}</b>
      <div className="flex flex-wrap gap-2">
        {option.values.map((value) => {
          const { variant, isExact } = switchOption(variants, current, index, value);
          if (!variant) return null;
          const isCurrent = current.optionValues[index] === value;
          const colors = bandColors(productName, value);
          // Vẫn bấm được để đăng ký báo khi có hàng, nhưng khách phải thấy là hết trước khi bấm thử từng loại
          const isSoldOut = offers.find((offer) => offer.variantId === variant.id)?.isSellable === false;
          return (
            <a
              key={value}
              // Link thật để mở được ở thẻ mới và để Google thấy từng loại, bấm thường thì đổi tại chỗ
              href={`?sku=${encodeURIComponent(variant.sku)}`}
              aria-current={isCurrent || undefined}
              title={isExact ? undefined : "Loại này không bán cùng lựa chọn đang có, bấm để đổi sang loại gần nhất"}
              onClick={(event) => onPlainClick(event, () => onPick(variant))}
              className={cn(
                "inline-flex min-h-[38px] min-w-14 items-center justify-center gap-2 rounded-md border border-[#c9d1cd] px-3 text-[13px] hover:border-primary max-md:min-h-10",
                isCurrent && "border-primary bg-[#f3faf6] font-medium shadow-[inset_0_0_0_1px_var(--primary)]",
                !isExact && "border-dashed text-muted-foreground",
                isSoldOut && "bg-muted text-muted-foreground",
              )}
            >
              {colors && <ResistorIcon colors={colors} />}
              <span className={cn(isSoldOut && "line-through")}>{value}</span>
              {isSoldOut && <span className="text-xs">hết hàng</span>}
            </a>
          );
        })}
      </div>
    </div>
  );
}

function onPlainClick(event: MouseEvent, action: () => void) {
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  action();
}

/** true khi phần tử đã trôi lên trên màn hình. */
function useScrolledPast(element: HTMLElement | null) {
  const [isPassed, setPassed] = useState(false);
  useEffect(() => {
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setPassed(!!entry && !entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return isPassed;
}
