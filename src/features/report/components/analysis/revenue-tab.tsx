"use client";

import { cn } from "cn";
import { parseAsStringLiteral, useQueryState } from "nuqs";

import { formatMoney, formatPercent } from "@/lib/format";

import { useRevenueReport } from "../../hooks";
import { compareParam, tooLongForDays } from "../../period";
import { pointLabels } from "../../point-labels";
import { GROUPS, rowLabel, toTabbedText } from "../../report-table";
import { comparisonName, dayCount, keyDay, partialNote, percentChange, pointInterval } from "../../series";
import type { Period } from "../../use-period";
import { Panel } from "../panel";
import { Choice } from "../period-picker";
import { TrendChart, type TrendPoint } from "../trend-chart";
import { Download } from "./download";
import { HourGrid } from "./hour-grid";
import { ReportGrid } from "./report-grid";

const TIMES = ["day", "week", "month", "quarter", "year"] as const;
type Time = (typeof TIMES)[number];

/** 2026-W05 → Tuần 5, 2026-12 → 12/26. */
function tick(key: string, groupBy: Time) {
  if (groupBy === "day") return pointLabels(key, "day").tick;
  if (groupBy === "month") return pointLabels(`${key}-01`, "month").tick;
  if (groupBy === "week") return `Tuần ${Number(key.split("-W")[1])}`;
  return key.split("-").reverse().join("/");
}

/** Shop có đang lớn lên không, và lúc nào đông khách. */
export function RevenueTab({ period }: { period: Period }) {
  const { range, compare, preset, today } = period;
  const [picked, setPicked] = useQueryState("theo", parseAsStringLiteral(TIMES).withOptions({ history: "push" }));
  const noDays = tooLongForDays(range);
  const groupBy: Time = picked && !(picked === "day" && noDays) ? picked : pointInterval(range);
  const query = useRevenueReport(range, groupBy, compareParam(compare));
  const than = comparisonName(preset, compare);

  return (
    <div className="flex flex-col gap-3">
      <Panel
        title="Doanh thu đi lên hay đi xuống"
        query={query}
        isEmpty={({ report }) => report.rows.length === 0}
        empty="Chưa có đơn nào giao xong trong khoảng này. Doanh thu tính theo ngày giao hàng xong, không theo ngày đặt."
        action={
          <div className="flex text-[13px]" role="group" aria-label="Mỗi cột là một">
            {TIMES.map((key) => (
              <Choice key={key} isOn={groupBy === key} disabled={key === "day" && noDays} title={key === "day" && noDays ? "Xem theo ngày tối đa 92 ngày" : undefined} onClick={() => void setPicked(key)} className={cn("h-9 px-2.5 disabled:cursor-not-allowed disabled:opacity-45")}>
                {GROUPS[key]}
              </Choice>
            ))}
          </div>
        }
      >
        {({ report, groupBy: shown }) => {
          const by = shown as Time;
          const rows = [...report.rows].sort((a, b) => (a.key ?? "").localeCompare(b.key ?? ""));
          const points: TrendPoint[] = rows.map((row) => ({
            key: row.key!,
            tick: tick(row.key!, by),
            label: rowLabel(row, by),
            value: row.netRevenue,
            previous: row.previousNetRevenue ?? 0,
            partial: by === "day" ? undefined : partialNote(keyDay(row.key!, by), by, range, today),
          }));
          const best = rows.reduce((top, row) => (row.netRevenue > top.netRevenue ? row : top), rows[0]);
          const change = percentChange(report.total.netRevenue, report.total.previousNetRevenue ?? 0);
          const moved = change === null ? `${than} chưa có doanh thu để so` : change === 0 ? `bằng ${than}` : `${change > 0 ? "tăng" : "giảm"} ${formatPercent(Math.abs(change))} so với ${than}`;
          return (
            <>
              <p className="mb-3 text-base font-medium text-balance">
                Cả kỳ {formatMoney(report.total.netRevenue)}, {moved}.
                {rows.length > 1 && ` Cao nhất là ${by === "month" ? "tháng " : by === "year" ? "năm " : ""}${rowLabel(best, by)} với ${formatMoney(best.netRevenue)}.`}
              </p>
              {rows.length === 1 && dayCount(range) < 7 ? (
                <p className="text-muted-foreground">Cả kỳ chỉ có một cột nên không vẽ biểu đồ. Chọn Tuần này hoặc dài hơn để thấy đi lên hay đi xuống.</p>
              ) : (
                <TrendChart points={points} format={formatMoney} unit={GROUPS[by]} previousName={compare === "nam-truoc" ? "Năm trước" : "Kỳ trước"} />
              )}
            </>
          );
        }}
      </Panel>

      <HourGrid range={range} />

      {query.data && query.data.report.rows.length > 0 && (
        <section aria-labelledby="bang-doanh-thu" className="min-w-0 rounded-lg bg-card pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
            <h2 id="bang-doanh-thu" className="font-medium">
              Bảng số
            </h2>
            <Download name={`doanh-thu-${range.from}-${range.to}`} disabled={query.isPlaceholderData} text={() => toTabbedText(query.data.report, query.data.groupBy)} />
          </div>
          <div className={cn(query.isPlaceholderData && "opacity-60")}>
            <ReportGrid report={query.data.report} groupBy={query.data.groupBy} />
          </div>
        </section>
      )}
    </div>
  );
}
