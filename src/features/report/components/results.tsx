"use client";

import { cn } from "cn";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useState } from "react";

import type { DashboardSummary, Metric } from "@/lib/api-types";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";

import { useRevenuePoints, useRevenueReport, useSummary } from "../hooks";
import { compareParam, describePrevious } from "../period";
import { pointLabels, UNITS } from "../point-labels";
import { bucket, comparisonName, conclusion, dayCount, type MetricKey, partialNote, pointInterval, previousRange } from "../series";
import type { Period } from "../use-period";
import { LoadError } from "./panel";
import { TrendChart, type TrendPoint } from "./trend-chart";

const TABS: { key: MetricKey; label: string; of: (summary: DashboardSummary) => Metric | null; format: (value: number) => string }[] = [
  { key: "revenue", label: "Doanh thu", of: (s) => s.netRevenue, format: formatMoney },
  { key: "orders", label: "Đơn đã giao", of: (s) => s.deliveredOrders, format: formatNumber },
  { key: "average", label: "Trung bình một đơn", of: (s) => s.averageOrderValue, format: formatMoney },
  { key: "profit", label: "Lãi gộp", of: (s) => s.grossProfit, format: formatMoney },
];

/** Kết quả của kỳ: bốn con số và một biểu đồ là một khối. Bấm số nào thì biểu đồ vẽ số đó. */
export function Results({ period }: { period: Period }) {
  const { range, compare, preset, today } = period;
  const [picked, setPicked] = useState<MetricKey>("revenue");
  const query = { ...range, compare: compareParam(compare) };
  const summary = useSummary(query);

  if (summary.error) {
    return (
      <div className="rounded-lg bg-card p-4">
        <LoadError error={summary.error} onRetry={() => void summary.refetch()} />
      </div>
    );
  }
  const data = summary.data;
  if (!data) return <div className="h-[560px] animate-pulse rounded-lg bg-card sm:h-[500px]" />;

  const tabs = TABS.filter((tab) => tab.of(data) !== null);
  const tab = tabs.find(({ key }) => key === picked) ?? tabs[0];
  const than = comparisonName(preset, compare);

  return (
    <section aria-label="Kết quả của kỳ" aria-busy={summary.isPlaceholderData} className={cn("overflow-hidden rounded-lg bg-card", summary.isPlaceholderData && "opacity-60")}>
      <div role="group" aria-label="Chọn số để vẽ biểu đồ" className={cn("grid grid-cols-2 gap-px border-b bg-border", tabs.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
        {tabs.map(({ key, label, of, format }) => {
          const metric = of(data)!;
          const isOn = key === tab.key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isOn}
              onClick={() => setPicked(key)}
              className={cn(
                "flex flex-col items-start border-b-3 border-transparent bg-card px-4 py-3 text-left -outline-offset-2 hover:bg-primary-soft max-lg:last:odd:col-span-2",
                isOn && "border-primary bg-primary-soft",
              )}
            >
              <span className={cn(isOn ? "font-bold text-primary" : "text-muted-foreground")}>{label}</span>
              <span className="mt-1 text-xl font-bold tabular-nums md:text-2xl">{format(metric.value)}</span>
              <span className="mt-0.5 text-[13px]">
                <Change metric={metric} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-4">
        <p className="mb-3 text-base font-medium text-balance">{conclusion(tab.key, data, than)}</p>
        {dayCount(range) === 1 ? (
          <p className="text-muted-foreground">Xem một ngày thì chưa vẽ được biểu đồ. Chọn Tuần này hoặc Tháng này để xem từng ngày.</p>
        ) : (
          <Series period={period} summary={data} metric={tab.key} format={tab.format} />
        )}
        <div className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          <p>So với {describePrevious(data, range.to === today)}.</p>
          <p>
            Tính theo ngày giao hàng xong. Doanh thu đã gồm VAT, đã trừ giảm giá và hàng trả, chưa gồm phí ship.
            {data.grossProfit && " Lãi gộp là doanh thu chưa VAT trừ giá vốn."}
          </p>
          {!!data.itemsWithoutCost && <p className="text-buy">{formatNumber(data.itemsWithoutCost)} dòng hàng đã bán chưa có giá vốn, nên lãi thật thấp hơn số này.</p>}
        </div>
      </div>
    </section>
  );
}

/**
 * Doanh thu có API riêng trả đủ hai đường. Ba số còn lại lấy từ báo cáo doanh thu của từng kỳ rồi ghép vào cùng các điểm,
 * nên chỉ tải khi người xem bấm sang.
 */
function Series({ period: { range, compare, today }, summary, metric, format }: { period: Period; summary: DashboardSummary; metric: MetricKey; format: (value: number) => string }) {
  const interval = pointInterval(range);
  const groupBy = interval === "month" ? "month" : "day";
  const before = previousRange(summary);
  const points = useRevenuePoints({ ...range, compare: compareParam(compare), interval });
  const isRevenue = metric === "revenue";
  const now = useRevenueReport(range, groupBy, "PREVIOUS", !isRevenue);
  const then = useRevenueReport(before, groupBy, "PREVIOUS", !isRevenue);

  const queries = isRevenue ? [points] : [points, now, then];
  const failed = queries.find((query) => query.error);
  if (failed?.error) return <LoadError error={failed.error} onRetry={() => queries.forEach((query) => void query.refetch())} />;
  if (!points.data || (!isRevenue && (!now.data || !then.data))) return <div className="h-[292px] animate-pulse rounded-md bg-muted" />;

  const starts = points.data.map((point) => point.day);
  let values: { value: number; previous: number }[];
  if (isRevenue) {
    values = points.data.map((point) => ({ value: point.netRevenue, previous: point.previousNetRevenue }));
  } else {
    const current = bucket(starts, now.data!.report.rows, interval, range.from);
    const earlier = bucket(starts, then.data!.report.rows, interval, before.from);
    const pick = ({ orders, netRevenue, profit }: (typeof current)[number]) => (metric === "orders" ? orders : metric === "profit" ? profit : orders && Math.round(netRevenue / orders));
    values = current.map((total, index) => ({ value: pick(total), previous: pick(earlier[index]) }));
  }
  const data: TrendPoint[] = starts.map((day, index) => ({
    key: day,
    ...pointLabels(day, interval),
    ...values[index],
    partial: interval === "day" ? undefined : partialNote(day, interval, range, today),
  }));
  if (data.every((point) => point.value === 0 && point.previous === 0)) {
    return <p className="py-10 text-center text-muted-foreground">Chưa có đơn nào giao xong trong khoảng này và kỳ so sánh.</p>;
  }
  return (
    <div className={cn(points.isPlaceholderData && "opacity-60")}>
      <TrendChart points={data} format={format} unit={UNITS[interval]} previousName={compare === "nam-truoc" ? "Năm trước" : "Kỳ trước"} />
      {/* Báo cáo không cắt kỳ so sánh theo giờ như bốn con số, nên nói ra cho khỏi tưởng cộng sai */}
      {!isRevenue && <p className="mt-1 text-[13px] text-muted-foreground">Trên biểu đồ này, ngày cuối của kỳ so sánh tính trọn ngày.</p>}
    </div>
  );
}

/** Có mũi tên và chữ, để người khó phân biệt màu vẫn đọc được. */
function Change({ metric: { value, previous, changePercent } }: { metric: Metric }) {
  if (value === previous) return <span className="text-muted-foreground">Không đổi</span>;
  if (changePercent === null) return <span className="text-muted-foreground">{previous === 0 ? "Trước đó chưa có" : "Trước đó bị âm"}</span>;
  const isUp = value > previous;
  const Arrow = isUp ? ArrowUp : ArrowDown;
  return (
    <span className={cn("inline-flex items-center gap-0.5", isUp ? "text-primary" : "text-buy")}>
      <Arrow size={14} aria-hidden />
      {isUp ? "Tăng" : "Giảm"} {formatPercent(Math.abs(changePercent))}
    </span>
  );
}
