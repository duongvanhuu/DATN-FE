"use client";

import Image from "next/image";
import { useDeferredValue, useState } from "react";

import { Button } from "@/components/ui/button";
import { SearchPicker } from "@/components/ui/search-picker";
import type { ProductCard } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

import { useProduct, useSuggestions } from "../hooks";

type Product = Pick<ProductCard, "slug" | "name">;

type Props = {
  /** Sản phẩm đang chọn mà có nhiều loại, để đổi loại không phải tìm lại từ đầu */
  current: Product | null;
  candidates: ProductCard[];
  disabled: boolean;
  /** Nhận mã biến thể, tức là đã rõ loại nào */
  onPick: (variantId: number) => void;
};

/** Chọn món cho một dòng: từ các món gợi ý, hoặc tự tìm. Món có nhiều loại thì phải chọn thêm loại. */
export function PartChooser({ current, candidates, disabled, onPick }: Props) {
  const [text, setText] = useState("");
  const { data, isFetching } = useSuggestions(useDeferredValue(text.trim()));
  const [product, setProduct] = useState<Product | null>(null);
  const choose = (chosen: ProductCard) => (chosen.variantId === null ? setProduct(chosen) : onPick(chosen.variantId));

  if (product) return <VariantChooser product={product} disabled={disabled} onPick={onPick} onBack={() => setProduct(null)} />;
  return (
    <div className="flex flex-col items-start gap-2.5 *:w-full">
      {current && (
        <Button variant="plain" size="sm" className="w-fit! max-md:h-10" onClick={() => setProduct(current)}>
          Vẫn món này, đổi loại
        </Button>
      )}
      {candidates.length > 0 && (
        <ul className="divide-y rounded-md border bg-card">
          {candidates.map((candidate) => (
            <li key={candidate.id} className="flex items-center gap-2.5 px-2.5 py-2">
              <ProductLine product={candidate} />
              <Button variant="plain" size="sm" className="max-md:h-10" disabled={disabled} onClick={() => choose(candidate)} aria-label={`Chọn ${candidate.name}`}>
                {candidate.variantId === null ? "Chọn loại" : "Chọn"}
              </Button>
            </li>
          ))}
        </ul>
      )}
      <SearchPicker
        label={candidates.length > 0 || current ? "Hoặc tự tìm" : "Tự tìm trong cửa hàng"}
        placeholder="Gõ mã, trị số hoặc tên hàng"
        text={text}
        onText={setText}
        items={data?.products ?? []}
        isFetching={isFetching}
        nameOf={({ name }) => name}
        onPick={choose}
      >
        {(item) => (
          <span className="flex items-center gap-2.5">
            <ProductLine product={item} />
          </span>
        )}
      </SearchPicker>
    </div>
  );
}

function ProductLine({ product }: { product: ProductCard }) {
  return (
    <>
      {product.imageUrl ? <Image src={product.imageUrl} alt="" width={40} height={40} className="size-10 rounded-sm object-cover" /> : <span className="size-10 rounded-sm bg-muted" />}
      <span className="min-w-0 flex-1 text-[13px] leading-snug">
        <span className="line-clamp-2">{product.name}</span>
        <span className="text-muted-foreground tabular-nums">
          {product.priceTo > product.priceFrom && "từ "}
          {formatMoney(product.priceFrom)}
          {!product.inStock && ", hết hàng"}
        </span>
      </span>
    </>
  );
}

function VariantChooser({ product, disabled, onPick, onBack }: { product: Product; disabled: boolean; onPick: (variantId: number) => void; onBack: () => void }) {
  const { data, error } = useProduct(product.slug);
  return (
    <div className="rounded-md border bg-card p-2.5">
      <p className="font-medium">{product.name}, chọn loại:</p>
      {error && <p className="mt-1 text-buy">{error.message}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {data?.variants.map((variant) => (
          <Button key={variant.id} variant="plain" className="h-auto min-h-10 flex-col gap-0 py-1 leading-tight" disabled={disabled} onClick={() => onPick(variant.id)}>
            {variant.name ?? variant.sku}
            <span className="text-xs font-normal text-muted-foreground tabular-nums">{formatMoney(variant.price)}</span>
          </Button>
        ))}
        {!data && !error && <span className="h-10 w-40 animate-pulse rounded-md bg-muted" />}
      </div>
      <Button variant="link" size="inline" className="mt-2 text-[13px]" onClick={onBack}>
        Chọn món khác
      </Button>
    </div>
  );
}
