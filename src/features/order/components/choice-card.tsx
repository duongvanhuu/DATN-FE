import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

type Props = Omit<ComponentProps<"input">, "type" | "title"> & { title: string; note?: ReactNode; icon?: ReactNode };

/** Một lựa chọn dạng khung bấm được cả ô. Không chọn được thì mờ đi nhưng vẫn đọc được lý do ở `note`. */
export function ChoiceCard({ title, note, icon, className, ...input }: Props) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-lg border border-input p-3 has-checked:border-primary has-checked:bg-primary-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-disabled:cursor-not-allowed has-disabled:bg-muted has-disabled:text-muted-foreground",
        className,
      )}
    >
      <input type="radio" className="size-[18px] shrink-0 accent-primary" {...input} />
      <span className="min-w-0 flex-1">
        <span className="block">{title}</span>
        {note && <span className="block text-[13px] text-muted-foreground">{note}</span>}
      </span>
      {icon && <span className="shrink-0 text-primary">{icon}</span>}
    </label>
  );
}
