import { X } from "lucide-react";

/** Một mục đã chọn, có nút bỏ. Đặt trong `<ul className="flex flex-wrap gap-2">`. */
export const RemovableChip = ({ label, disabled, onRemove }: { label: string; disabled?: boolean; onRemove: () => void }) => (
  <li className="flex max-w-full items-center gap-1 rounded-md bg-primary-soft py-1 pr-1 pl-2.5 text-[13px]">
    <span className="truncate">{label}</span>
    <button type="button" aria-label={`Bỏ ${label}`} disabled={disabled} onClick={onRemove} className="inline-flex size-7 shrink-0 items-center justify-center rounded-md hover:text-buy disabled:opacity-45">
      <X size={14} />
    </button>
  </li>
);
