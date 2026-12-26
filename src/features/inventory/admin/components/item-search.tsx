"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { ScanBarcode } from "lucide-react";
import { type RefObject, useDeferredValue, useRef, useState } from "react";
import { toast } from "sonner";

import { ApiError } from "@/lib/api-client";
import type { StockItem } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { lookupItems, useStockItems } from "../hooks";

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  /** Tên ô cho trình đọc màn hình, ví dụ "Thêm món vào phiếu" */
  label: string;
  warehouseId: number;
  /** Kiểm kho thì giấu số tồn, để người đếm không chép lại số có sẵn */
  showStock: boolean;
  /** Chọn trong danh sách gợi ý: còn phải gõ số lượng */
  onPick: (item: StockItem) => void;
  /** Gõ đúng mã rồi Enter, máy quét mã vạch cũng làm y như vậy */
  onScan: (item: StockItem) => void;
};

export function ItemSearch({ inputRef, label, warehouseId, showStock, onPick, onScan }: Props) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const highlighted = useRef(false);
  const keyword = useDeferredValue(text.trim());
  const { data: items = [], isFetching } = useStockItems(keyword, warehouseId);

  const pick = (item: StockItem) => {
    setText("");
    setOpen(false);
    onPick(item);
  };

  /** Hỏi lại đúng mã chứ không lấy dòng đầu của gợi ý: máy quét gõ nhanh hơn gợi ý kịp về. */
  const scan = async () => {
    const code = text.trim();
    if (!code) return;
    setText(""); // xoá ngay để quét tiếp được món sau
    try {
      const [item] = await lookupItems([code], warehouseId);
      if (item) {
        setOpen(false);
        return onScan(item);
      }
      toast.error(`Không có SKU hay mã vạch nào là ${code}`);
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      toast.error(error.message);
    }
    setText((current) => current || code);
  };

  return (
    <Autocomplete.Root
      items={items}
      value={text}
      onValueChange={(value, { reason }) => reason !== "item-press" && setText(value)}
      open={open && keyword.length >= 2}
      onOpenChange={setOpen}
      onItemHighlighted={(item) => {
        highlighted.current = item !== undefined;
      }}
      itemToStringValue={(item: StockItem) => item.sku}
      filter={null}
    >
      <Autocomplete.InputGroup className="relative">
        <ScanBarcode size={18} aria-hidden="true" className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
        <Autocomplete.Input
          ref={inputRef}
          aria-label={label}
          placeholder="Quét mã vạch, hoặc gõ SKU, tên hàng"
          enterKeyHint="done"
          onKeyDown={(event) => {
            if (event.key !== "Enter" || highlighted.current) return;
            event.preventDefault();
            void scan();
          }}
          className="h-11 w-full rounded-md border border-input bg-card pr-3 pl-10 text-base md:text-sm"
        />
      </Autocomplete.InputGroup>
      <Autocomplete.Portal>
        <Autocomplete.Positioner sideOffset={4} align="start" className="z-50 outline-none">
          <Autocomplete.Popup aria-busy={isFetching || undefined} className="max-h-[min(var(--available-height),24rem)] w-[var(--anchor-width)] overflow-y-auto rounded-lg bg-card py-1 shadow-pop">
            <Autocomplete.Empty>
              <p className="px-3 py-3 text-muted-foreground empty:hidden">{!isFetching && `Không có món nào khớp “${keyword}”`}</p>
            </Autocomplete.Empty>
            <Autocomplete.List>
              {(item: StockItem) => (
                <Autocomplete.Item key={item.variantId} value={item} onClick={() => pick(item)} className="flex min-h-11 cursor-pointer items-center gap-3 px-3 py-1.5 leading-snug outline-none data-highlighted:bg-primary-soft">
                  <span className="min-w-0 flex-1">
                    <b className="font-medium">{item.sku}</b>
                    <span className="block text-[13px] text-muted-foreground">
                      {item.productName}
                      {item.variantName && `, ${item.variantName}`}
                    </span>
                  </span>
                  <span className="text-right text-[13px] whitespace-nowrap text-muted-foreground">
                    {item.binLocation && <span className="block">Kệ {item.binLocation}</span>}
                    {showStock && `Có thể bán ${formatNumber(item.available)}`}
                  </span>
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
