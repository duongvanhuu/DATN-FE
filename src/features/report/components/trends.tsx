"use client";

import { cn } from "cn";
import Link from "next/link";

import { useCan } from "@/features/account/hooks";
import type { ProductTrend } from "@/lib/api-types";

import { useTrends } from "../hooks";
import { compareParam, describeRange } from "../period";
import { comparisonName, previousRange } from "../series";
import { sparklinePoints } from "../sparkline";
import { fromTo, percentText, quantityChange, trendRange } from "../trend-items";
import type { Period } from "../use-period";
import { LoadError } from "./panel";

const EMPTY = "Chưa món nào đủ 3 đơn để so. Chọn khoảng dài hơn để thấy.";

/** Món nào đang lên, món nào đang xuống: lượng đặt của kỳ này so với kỳ so sánh, kèm đường 8 tuần. */
export function Trends({ period, limit, className }: { period: Period; limit: number; className?: string }) {
  const { compare, preset, today } = period;
  const { range, isWidened } = trendRange(period.range);
  const { data, error, isPlaceholderData, refetch } = useTrends({ ...range, compare: compareParam(compare), limit });
  return (
    <section aria-labelledby="hang-len-xuong" className={cn("min-w-0 p-4", className)}>
      <h2 id="hang-len-xuong" className="font-medium">
        Hàng đang lên, đang xuống
      </h2>
      {isWidened && data && (
        <p className="mt-0.5 text-[13px] font-medium">
          Kỳ đang chọn ngắn hơn 7 ngày nên khối này tính {range.to === today ? "7 ngày gần nhất" : "7 ngày"} ({describeRange(range)}), so với {describeRange(previousRange(data))}.
        </p>
      )}
      {error ? (
        <LoadError error={error} onRetry={() => void refetch()} />
      ) : !data ? (
        <div className="mt-3 h-80 animate-pulse rounded-md bg-muted" />
      ) : data.rising.length === 0 && data.falling.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">{EMPTY}</p>
      ) : (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Lượng khách đặt so với {isWidened ? "kỳ so sánh" : comparisonName(preset, compare)}, xếp theo mức đổi tính bằng phần trăm. Món bán ít được tính nhẹ đi, để từ 1 lên 3 cái không đứng trên từ 28 lên 126. Đường xám nhỏ là 8 tuần gần nhất.
          </p>
          <div className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            <Side title="Đang lên" items={data.rising} isUp />
            <Side title="Đang xuống" items={data.falling} />
          </div>
        </div>
      )}
    </section>
  );
}

function Side({ title, items, isUp = false }: { title: string; items: ProductTrend[]; isUp?: boolean }) {
  const canOpen = useCan("product.read");
  return (
    <div className="min-w-0">
      <h3 className="border-b pb-1.5 text-[13px] font-medium text-muted-foreground">{title}</h3>
      {items.length === 0 ? (
        <p className="py-3 text-[13px] text-muted-foreground">Không có món nào.</p>
      ) : (
        <ul className="divide-y">
          {items.map((item) => (
            <li key={item.productId} className="flex items-center gap-3 py-2">
              <span className="min-w-0 flex-1">
                {canOpen ? (
                  <Link href={`/admin/san-pham/${item.productId}`} title={item.name} className="line-clamp-2 hover:text-primary sm:line-clamp-1">
                    {item.name}
                  </Link>
                ) : (
                  <span title={item.name} className="line-clamp-2 sm:line-clamp-1">
                    {item.name}
                  </span>
                )}
                <span className="block text-[13px] text-muted-foreground tabular-nums">{fromTo(item)}</span>
              </span>
              <Sparkline values={item.weekly} />
              <span className={cn("min-w-16 shrink-0 text-right whitespace-nowrap tabular-nums", isUp ? "text-primary" : "text-buy")}>
                {/* Kỳ so sánh ít quá thì không có phần trăm, số cái lên làm số chính */}
                <b className="block font-medium">{percentText(item) ?? quantityChange(item)}</b>
                {percentText(item) && <span className="block text-[13px]">{quantityChange(item)}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Một màu trung tính: đường này vẽ 8 tuần, không phải mức tăng giảm của kỳ, tô đỏ hay xanh theo kỳ là nói sai. */
const Sparkline = ({ values }: { values: number[] }) => (
  <svg width="56" height="24" viewBox="0 0 56 24" role="img" aria-label={`8 tuần gần nhất: ${values.join(", ")}`} className="shrink-0 text-muted-foreground">
    <polyline points={sparklinePoints(values, 56, 24)} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
