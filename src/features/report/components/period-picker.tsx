"use client";

import { cn } from "cn";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import { type Compare, compareOptions, describeRange, type Preset, PRESETS, rangeProblem } from "../period";
import type { Period } from "../use-period";

const DATE = "h-10 rounded-md border border-input bg-card px-2.5";

/** Một hàng lọc cho mọi khối bên dưới, để các con số luôn nói về cùng một khoảng ngày. */
export function PeriodPicker({ today, preset, range, problem, compare, setPreset, setCustom, setCompare, hasCompare = true }: Period & { hasCompare?: boolean }) {
  const [isOpen, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isCustom = preset === null;

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {/* Điện thoại xếp hai hàng ba nút, không để lựa chọn nào khuất phải vuốt mới thấy */}
      <div className="max-sm:grid max-sm:w-full max-sm:grid-cols-3 max-sm:[&>button]:m-0 max-sm:[&>button]:-mt-px max-sm:[&>button]:-ml-px max-sm:[&>button]:rounded-none sm:flex" role="group" aria-label="Khoảng ngày">
        {(Object.keys(PRESETS) as Preset[]).map((key) => (
          <Choice
            key={key}
            isOn={preset === key && !isOpen}
            onClick={() => {
              setOpen(false);
              setPreset(key);
            }}
          >
            {PRESETS[key]}
          </Choice>
        ))}
        <Choice isOn={isCustom || isOpen} onClick={() => setOpen(true)}>
          Tuỳ chọn
        </Choice>
      </div>
      {isCustom || isOpen ? (
        // Bấm Xem mới đổi, vì ô ngày báo thay đổi cả khi năm mới gõ được một chữ số
        <form
          key={`${range.from}${range.to}`}
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const next = { from: String(form.get("from")), to: String(form.get("to")) };
            const problem = rangeProblem(next, today);
            setError(problem);
            if (problem) return;
            setOpen(false);
            setCustom(next);
          }}
        >
          <input type="date" name="from" aria-label="Từ ngày" defaultValue={range.from} max={today} className={DATE} />
          <span aria-hidden>–</span>
          <input type="date" name="to" aria-label="Tới ngày" defaultValue={range.to} max={today} className={DATE} />
          <Button type="submit" variant="outline">
            Xem
          </Button>
          {error && (
            <span role="alert" className="text-buy">
              {error}
            </span>
          )}
        </form>
      ) : (
        <span className="text-muted-foreground">{describeRange(range)}</span>
      )}
      {problem && !isCustom && !isOpen && (
        <span role="alert" className="text-buy">
          {problem}. Đang hiện {PRESETS[preset].toLowerCase()}.
        </span>
      )}
      {hasCompare && (
        <select aria-label="So sánh" value={compare} onChange={(event) => setCompare(event.target.value as Compare)} className="h-10 rounded-md border border-input bg-card px-2.5">
          {compareOptions(range).map(({ value, label, isDisabled }) => (
            <option key={value} value={value} disabled={isDisabled}>
              {label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}

/** Nút trong một dãy chọn một. */
export function Choice({ isOn, className, ...props }: { isOn: boolean } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={isOn}
      className={cn("-ml-px h-10 shrink-0 border border-input bg-card px-3 whitespace-nowrap first:ml-0 first:rounded-l-md last:rounded-r-md hover:text-primary", isOn && "relative z-1 border-primary bg-primary-soft font-bold text-primary", className)}
      {...props}
    />
  );
}
