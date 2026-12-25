"use client";

import { parseAsString, useQueryState } from "nuqs";

import type { Variant } from "@/lib/api-types";

/** Biến thể đang chọn nằm trên URL (?sku=...) nên gửi link cho bạn là mở đúng loại, và ảnh với khối mua luôn khớp nhau. */
export function useVariant(variants: Variant[]) {
  const [sku, setSku] = useQueryState("sku", parseAsString.withOptions({ history: "replace" }));
  return { variant: variants.find((v) => v.sku === sku) ?? variants[0], select: (next: Variant) => void setSku(next.sku) };
}
