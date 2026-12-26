"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { type ReactNode, useState } from "react";

/** Gõ ít hơn thế này thì danh sách trả về quá dài, chưa có ích. */
export const MIN_KEYWORD = 2;

type Props<T> = {
  label: string;
  placeholder: string;
  text: string;
  onText: (text: string) => void;
  items: T[];
  isFetching: boolean;
  onPick: (item: T) => void;
  /** Tên của một dòng, cho trình đọc màn hình */
  nameOf: (item: T) => string;
  children: (item: T) => ReactNode;
};

/** Gõ để tìm trên server rồi chọn một dòng, như tìm sản phẩm, tìm khách. Chọn xong thì ô trống lại. */
export function SearchPicker<T extends { id: number }>({ label, placeholder, text, onText, items, isFetching, onPick, nameOf, children }: Props<T>) {
  const [open, setOpen] = useState(false);
  const isLongEnough = text.trim().length >= MIN_KEYWORD;
  return (
    <Autocomplete.Root
      items={isLongEnough ? items : []}
      value={text}
      onValueChange={(value, { reason }) => reason !== "item-press" && onText(value)}
      open={open && isLongEnough}
      onOpenChange={setOpen}
      itemToStringValue={nameOf}
      filter={null}
    >
      <label className="block">
        <span className="mb-1 block font-medium">
          {label} <span className="font-normal text-muted-foreground">(không bắt buộc)</span>
        </span>
        <Autocomplete.Input
          placeholder={placeholder}
          // Enter ở ô này là chọn dòng đang sáng, không phải gửi cả form
          onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
          className="h-11 w-full rounded-md border border-input bg-card px-3 text-base md:text-sm"
        />
      </label>
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4} align="start" className="z-50 outline-none">
          <Autocomplete.Popup aria-busy={isFetching || undefined} className="max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] overflow-y-auto rounded-lg bg-card py-1 shadow-pop">
            <Autocomplete.Empty>
              <p className="px-3 py-3 text-muted-foreground empty:hidden">{!isFetching && `Không có gì khớp “${text.trim()}”`}</p>
            </Autocomplete.Empty>
            <Autocomplete.List>
              {(item: T) => (
                <Autocomplete.Item
                  key={item.id}
                  value={item}
                  onClick={() => {
                    onText("");
                    setOpen(false);
                    onPick(item);
                  }}
                  className="cursor-pointer px-3 py-2 leading-snug outline-none data-highlighted:bg-primary-soft"
                >
                  {children(item)}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
