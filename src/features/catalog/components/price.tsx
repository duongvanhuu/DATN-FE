import { cn } from "cn";

import { formatMoney } from "@/lib/format";

export function Price({ amount, compareAt, from = false, className }: { amount: number; compareAt?: number | null; from?: boolean; className?: string }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-1.5 whitespace-nowrap tabular-nums">
      <b className={cn("text-[17px] leading-5 text-buy", className)}>
        {from && <span className="text-xs font-normal text-muted-foreground">Từ </span>}
        {formatMoney(amount)}
      </b>
      {!!compareAt && compareAt > amount && (
        <s className="text-xs text-muted-foreground">
          <span className="sr-only">Giá cũ </span>
          {formatMoney(compareAt)}
        </s>
      )}
    </span>
  );
}
