"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Search } from "lucide-react";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useDeferredValue, useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { useSuggestions } from "@/features/catalog/hooks";
import type { ProductCard } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

import { QUICK_KEYWORDS } from "./quick-keywords";

type Entry = { label: string; href: string; product?: ProductCard };
type Group = { value: string; items: Entry[] };

const searchHref = (keyword: string) => `/tim-kiem?q=${encodeURIComponent(keyword)}`;
/** Từ khoá chỉ tới một loại của sản phẩm, như trị số điện trở, thì mở trang với loại đó đã chọn sẵn. */
const productHref = (p: ProductCard) => `/san-pham/${p.slug}${p.matchedVariant ? `?sku=${encodeURIComponent(p.matchedVariant.sku)}` : ""}`;
const QUICK: Group = { value: "Tìm nhanh", items: QUICK_KEYWORDS.slice(0, 8).map((label) => ({ label, href: searchHref(label) })) };

export function SearchBox() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const keyword = useDeferredValue(text.trim());
  const { data, isFetching } = useSuggestions(keyword);

  const groups: Group[] =
    keyword.length < 2 || !data
      ? [QUICK]
      : [
          { value: "Nhóm hàng", items: data.categories.map((c) => ({ label: c.name, href: `/danh-muc/${c.slug}` })) },
          { value: "Sản phẩm", items: data.products.map((p) => ({ label: p.name, href: productHref(p), product: p })) },
        ].filter((group) => group.items.length > 0);

  /** Đầu trang giữ nguyên khi sang trang khác, nên phải tự đóng hộp gợi ý. Rời ô nhập để điện thoại hạ bàn phím. */
  function leave() {
    setOpen(false);
    input.current?.blur();
  }

  return (
    // Bấm Enter hay nút tìm khi chưa chọn gợi ý nào thì sang trang kết quả, tắt JavaScript vẫn chạy
    <Form action="/tim-kiem" role="search" className="relative" onSubmit={leave}>
      <Suspense>
        <SearchedKeyword onChange={setText} />
      </Suspense>
      <Autocomplete.Root
        items={groups}
        value={text}
        onValueChange={setText}
        open={open}
        onOpenChange={setOpen}
        itemToStringValue={(entry: Entry) => entry.label}
        filter={null}
        openOnInputClick
      >
        <Autocomplete.InputGroup className="flex [--ring:var(--link)] h-[42px] rounded-lg bg-card text-foreground">
          <Autocomplete.Input
            ref={input}
            name="q"
            aria-label="Tìm linh kiện"
            placeholder="Tìm mã, trị số hoặc tên hàng, ví dụ: atmega328p, cảm biến nhiệt độ"
            enterKeyHint="search"
            className="min-w-0 flex-1 rounded-l-lg bg-transparent px-4 text-base outline-offset-[-3px] placeholder:text-muted-foreground md:text-sm"
          />
          <button type="submit" aria-label="Tìm" className={buttonVariants({ variant: "highlight", className: "m-[3px] h-auto w-12 px-0 lg:w-16" })}>
            <Search size={20} strokeWidth={2.4} />
          </button>
        </Autocomplete.InputGroup>
        <Autocomplete.Portal>
          <Autocomplete.Positioner sideOffset={4} align="start" className="z-50 outline-none">
            <Autocomplete.Popup
              aria-busy={isFetching || undefined}
              className="pop-in max-h-[min(var(--available-height),32rem)] w-[var(--anchor-width)] overflow-y-auto rounded-lg bg-card py-1.5 text-sm shadow-pop"
            >
              <Autocomplete.Empty>
                <div className="px-4 py-3 empty:hidden">
                  <p className="font-medium">Chưa thấy món nào khớp “{keyword}”</p>
                  {data?.didYouMean ? (
                    <p className="mt-1">
                      Có phải bạn tìm{" "}
                      <Link href={searchHref(data.didYouMean)} onClick={leave} className="font-bold text-link underline">
                        {data.didYouMean}
                      </Link>
                      ?
                    </p>
                  ) : (
                    <p className="mt-1 text-[13px] text-muted-foreground">Thử gõ mã in trên thân linh kiện, hoặc bớt vài chữ.</p>
                  )}
                </div>
              </Autocomplete.Empty>
              <Autocomplete.List>
                {(group: Group) => (
                  <Autocomplete.Group key={group.value} items={group.items}>
                    <Autocomplete.GroupLabel className="px-4 pt-2 pb-1 text-[13px] text-muted-foreground">{group.value}</Autocomplete.GroupLabel>
                    <Autocomplete.Collection>
                      {(entry: Entry) => (
                        <Autocomplete.Item
                          key={entry.href}
                          value={entry}
                          render={<Link href={entry.href} onClick={leave} />}
                          className="flex min-h-10 items-center gap-3 px-4 py-1 leading-snug outline-none data-highlighted:bg-primary-soft"
                        >
                          {entry.product?.imageUrl ? (
                            <Image src={entry.product.imageUrl} alt="" width={46} height={46} className="size-[46px] rounded-md object-cover" />
                          ) : (
                            <Search size={15} className="text-muted-foreground" aria-hidden="true" />
                          )}
                          <span className="min-w-0 flex-1">
                            {entry.label}
                            {entry.product?.matchedVariant && <span className="block text-[13px] font-medium text-primary">Loại {entry.product.matchedVariant.name}</span>}
                          </span>
                          {entry.product && <b className="text-buy tabular-nums">{formatMoney(entry.product.priceFrom)}</b>}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete.Collection>
                  </Autocomplete.Group>
                )}
              </Autocomplete.List>
              {keyword.length >= 2 && groups.length > 0 && (
                <Link href={searchHref(keyword)} onClick={leave} className="mt-1.5 block border-t py-3 text-center text-link hover:bg-primary-soft">
                  Xem tất cả kết quả cho “{keyword}”
                </Link>
              )}
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    </Form>
  );
}

/** Đang ở trang kết quả thì ô tìm ghi sẵn từ khoá, để khách sửa tiếp. Đọc địa chỉ trang nên phải nằm trong `<Suspense>`. */
function SearchedKeyword({ onChange }: { onChange: (keyword: string) => void }) {
  const isResults = usePathname() === "/tim-kiem";
  const keyword = useSearchParams().get("q");
  useEffect(() => {
    if (isResults && keyword) onChange(keyword);
  }, [isResults, keyword, onChange]);
  return null;
}
