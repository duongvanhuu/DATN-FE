"use client";

import { cn } from "cn";
import { ArrowDown, ArrowUp } from "lucide-react";

import type { Metric } from "@/lib/api-types";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";

import { useSummary } from "../hooks";
import { describePrevious, type Range } from "../period";
import { LoadError } from "./panel";

/** Số đủ từng đồng, không rút gọn: người bán hay đem so với sổ và với trang báo cáo. */
export function SummaryTiles({ range, today }: { range: Range; today: string }) {
  const { data, error, isPlaceholderData, refetch } = useSummary(range);
  if (error) {
    return (
      <div className="rounded-lg bg-card p-4">
        <LoadError error={error} onRetry={() => void refetch()} />
      </div>
    );
  }
  if (!data) return <div className="h-32 animate-pulse rounded-lg bg-card" />;

  const tiles = [
    { label: "Doanh thu", metric: data.netRevenue, format: formatMoney },
    { label: "Đơn đã giao", metric: data.deliveredOrders, format: formatNumber },
    { label: "Trung bình một đơn", metric: data.averageOrderValue, format: formatMoney },
    ...(data.grossProfit ? [{ label: "Lãi gộp", metric: data.grossProfit, format: formatMoney }] : []),
  ];
  return (
    <section aria-label="Kết quả kinh doanh" className={cn("overflow-hidden rounded-lg bg-card", isPlaceholderData && "opacity-60")}>
      <dl className="grid grid-cols-2 gap-px border-b bg-border lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
        {tiles.map(({ label, metric, format }) => (
          <div key={label} className="bg-card p-4 max-lg:last:odd:col-span-2">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-xl font-bold md:text-2xl">{format(metric.value)}</dd>
            <dd className="mt-0.5 text-[13px]">
              <Change metric={metric} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="px-4 py-3 text-[13px] leading-relaxed text-muted-foreground">
        <p>So với {describePrevious(data, range.to === today)}.</p>
        <p>
          Tính theo ngày giao hàng xong. Doanh thu đã gồm VAT, đã trừ giảm giá và hàng trả, chưa gồm phí ship.
          {data.grossProfit && " Lãi gộp là doanh thu chưa VAT trừ giá vốn."} Khách trả hàng thì số của ngày giao đơn đó giảm theo.
        </p>
        {!!data.itemsWithoutCost && <p className="text-buy">{formatNumber(data.itemsWithoutCost)} dòng hàng đã bán chưa có giá vốn, nên lãi thật thấp hơn số này.</p>}
      </div>
    </section>
  );
}

/** Có mũi tên và chữ, để người khó phân biệt màu vẫn đọc được. */
function Change({ metric: { value, previous, changePercent } }: { metric: Metric }) {
  if (value === previous) return <span className="text-muted-foreground">Không đổi</span>;
  if (changePercent === null) return <span className="text-muted-foreground">{previous === 0 ? "Kỳ trước chưa có" : "Kỳ trước bị âm"}</span>;
  const isUp = value > previous;
  const Arrow = isUp ? ArrowUp : ArrowDown;
  return (
    <span className={cn("inline-flex items-center gap-0.5", isUp ? "text-primary" : "text-buy")}>
      <Arrow size={14} aria-hidden />
      {isUp ? "Tăng" : "Giảm"} {formatPercent(Math.abs(changePercent))}
    </span>
  );
}
