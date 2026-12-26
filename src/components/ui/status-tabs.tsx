import { cn } from "cn";

import { formatNumber } from "@/lib/format";

type Tab<T> = { value: T | null; label: string; count?: number };

/** Hàng tab lọc theo trạng thái ở đầu các danh sách quản trị. Màn hình hẹp thì vuốt ngang. */
type Props<T> = { label: string; tabs: Tab<T>[]; current: T | null; onChange: (value: T | null) => void; className?: string };

export function StatusTabs<T extends string>({ label, tabs, current, onChange, className }: Props<T>) {
  return (
    <nav aria-label={label} className={cn("no-scrollbar mb-3 flex overflow-x-auto rounded-lg bg-card", className)}>
      {tabs.map(({ value, label: text, count }) => (
        <button
          key={value ?? "all"}
          type="button"
          aria-pressed={current === value}
          onClick={() => onChange(value)}
          className={cn("shrink-0 border-b-2 border-transparent px-3 py-2.5 whitespace-nowrap hover:text-primary", current === value && "border-primary font-bold text-primary")}
        >
          {text}
          {count ? ` (${formatNumber(count)})` : ""}
        </button>
      ))}
    </nav>
  );
}
