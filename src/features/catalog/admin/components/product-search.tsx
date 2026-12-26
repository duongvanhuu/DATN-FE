"use client";

import { useDeferredValue, useState } from "react";

import { MIN_KEYWORD, SearchPicker } from "@/components/ui/search-picker";
import type { AdminProductRow } from "@/lib/api-types";

import { useAdminProducts } from "../hooks";

/** Gõ tên hoặc mã để chọn một sản phẩm. */
export function ProductSearch({ label = "Thêm sản phẩm", exclude = [], onPick }: { label?: string; exclude?: number[]; onPick: (product: AdminProductRow) => void }) {
  const [text, setText] = useState("");
  const keyword = useDeferredValue(text.trim());
  const { data, isFetching } = useAdminProducts({ q: keyword, size: 10 }, keyword.length >= MIN_KEYWORD);
  const items = data?.data.filter(({ id }) => !exclude.includes(id)) ?? [];
  return (
    <SearchPicker label={label} placeholder="Gõ tên hoặc mã sản phẩm" text={text} onText={setText} items={items} isFetching={isFetching} nameOf={({ name }) => name} onPick={onPick}>
      {({ name, code }) => (
        <>
          {name}
          <span className="block text-[13px] text-muted-foreground">{code}</span>
        </>
      )}
    </SearchPicker>
  );
}
