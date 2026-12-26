"use client";

import { useDeferredValue, useState } from "react";

import { MIN_KEYWORD, SearchPicker } from "@/components/ui/search-picker";
import type { CustomerRow } from "@/lib/api-types";

import { useCustomers } from "../hooks";

export function CustomerSearch({ onPick }: { onPick: (customer: CustomerRow) => void }) {
  const [text, setText] = useState("");
  const keyword = useDeferredValue(text.trim());
  const { data, isFetching } = useCustomers({ q: keyword, size: 10 }, keyword.length >= MIN_KEYWORD);
  return (
    <SearchPicker label="Tìm khách" placeholder="Tên, email, số điện thoại" text={text} onText={setText} items={data?.data ?? []} isFetching={isFetching} nameOf={({ fullName }) => fullName} onPick={onPick}>
      {({ fullName, email, phone, groupName }) => (
        <>
          {fullName}
          {groupName && <span className="text-[13px] text-primary"> {groupName}</span>}
          <span className="block text-[13px] text-muted-foreground">{[email, phone].filter(Boolean).join(", ")}</span>
        </>
      )}
    </SearchPicker>
  );
}
