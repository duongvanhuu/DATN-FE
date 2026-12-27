"use client";

import { cn } from "cn";
import { ArrowDown, ArrowUp } from "lucide-react";
import { parseAsStringLiteral, useQueryState } from "nuqs";

import { formatMoney, formatPercent } from "@/lib/format";

import { useRevenueReport } from "../../hooks";
import { compareParam } from "../../period";
import { rowLabel, toTabbedText } from "../../report-table";
import { comparisonName, movers, percentChange } from "../../series";
import type { Period } from "../../use-period";
import { Panel } from "../panel";
import { Choice } from "../period-picker";
import { ShareBar } from "../share-bar";
import { Trends } from "../trends";
import { Download } from "./download";
import { ReportGrid } from "./report-grid";

const GROUPS = ["category", "brand"] as const;
const NAMES = { category: "Danh mục", brand: "Thương hiệu" };
const GONE = { category: "danh mục", brand: "thương hiệu" };
const NO_SALES = "Chưa bán được món nào trong khoảng này.";

/** Một nhóm so với chính nó ở kỳ so sánh. Có mũi tên và chữ, để người khó phân biệt màu vẫn đọc được. */
function Moved({ value, previous }: { value: number; previous: number }) {
  const change = percentChange(value, previous);
  if (change === null) return <p className="mt-1 text-[13px] text-muted-foreground">Kỳ so sánh chưa bán</p>;
  if (change === 0) return <p className="mt-1 text-[13px] text-muted-foreground">Bằng kỳ so sánh</p>;
  const Arrow = change > 0 ? ArrowUp : ArrowDown;
  return (
    <p className="mt-1 text-[13px] text-muted-foreground tabular-nums">
      {/* Mũi tên nằm trong dòng chữ, không dùng flex: dấu phẩy theo sau mới đứng đúng chân chữ */}
      <span className={change > 0 ? "text-primary" : "text-buy"}>
        <Arrow size={13} aria-hidden className="mr-0.5 inline align-[-2px]" />
        {change > 0 ? "Tăng" : "Giảm"} {formatPercent(Math.abs(change))}
      </span>
      , trước đó {formatMoney(previous)}
    </p>
  );
}

/** Nhóm nào, hãng nào nuôi shop, và món nào đang đổi chiều. */
export function ProductsTab({ period }: { period: Period }) {
  const { range, compare, preset } = period;
  const than = comparisonName(preset, compare);
  const [groupBy, setGroupBy] = useQueryState("nhom", parseAsStringLiteral(GROUPS).withDefault("category").withOptions({ history: "push" }));
  const shares = useRevenueReport(range, groupBy, compareParam(compare));
  const products = useRevenueReport(range, "product", compareParam(compare));

  return (
    <div className="flex flex-col gap-3">
      <div className="grid divide-y rounded-lg bg-card lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:divide-x lg:divide-y-0">
        <Panel
          title="Tiền đến từ đâu"
          className="rounded-none bg-transparent max-lg:min-h-[600px]"
          query={shares}
          isEmpty={({ report }) => report.rows.length === 0}
          empty={NO_SALES}
          action={
            <div className="flex text-[13px]" role="group" aria-label="Chia theo">
              {GROUPS.map((key) => (
                <Choice key={key} isOn={groupBy === key} onClick={() => void setGroupBy(key)} className="h-9 px-2.5">
                  {NAMES[key]}
                </Choice>
              ))}
            </div>
          }
        >
          {({ report, groupBy: by }) => {
            const rows = [...report.rows].sort((a, b) => b.netRevenue - a.netRevenue);
            const percent = (amount: number) => (report.total.netRevenue > 0 ? Math.round((amount / report.total.netRevenue) * 1000) / 10 : 0);
            const label = (row: (typeof rows)[number]) => (by === "brand" && row.key === "0" ? "Hàng không ghi thương hiệu" : rowLabel(row, by));
            const hasBefore = report.total.previousNetRevenue > 0;
            const { up, down } = movers(rows);
            // Nhóm kỳ trước có bán mà kỳ này không thì không có dòng, tiền của nó chỉ nằm trong dòng tổng
            const gone = report.total.previousNetRevenue - rows.reduce((sum, row) => sum + row.previousNetRevenue, 0);
            return (
              <>
                <p className="mb-3 font-medium text-balance">
                  {label(rows[0])} mang về nhiều nhất: {formatPercent(percent(rows[0].netRevenue))} doanh thu.
                  {hasBefore && up && ` So với ${than}, ${up === rows[0] ? "đây cũng là nhóm" : label(up)} tăng nhiều nhất (thêm ${formatMoney(up.netRevenue - up.previousNetRevenue)})`}
                  {hasBefore && down && `${up ? ";" : ` So với ${than},`} ${label(down)} giảm nhiều nhất (bớt ${formatMoney(down.previousNetRevenue - down.netRevenue)})`}
                  {hasBefore && (up || down) && "."}
                </p>
                <ul className="flex flex-col gap-3">
                  {rows.map((row) => (
                    <li key={row.key}>
                      <div className="flex justify-between gap-3">
                        <span className="min-w-0">{rowLabel(row, by)}</span>
                        <span className="shrink-0 tabular-nums">
                          <span className="text-muted-foreground">{formatMoney(row.netRevenue)}</span> <b className="inline-block min-w-12 text-right font-medium">{formatPercent(percent(row.netRevenue))}</b>
                        </span>
                      </div>
                      <ShareBar percent={percent(row.netRevenue)} />
                      {hasBefore && <Moved value={row.netRevenue} previous={row.previousNetRevenue} />}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-muted-foreground">
                  {hasBefore ? `Dòng nhỏ dưới mỗi thanh là so với ${than}.` : `Chưa có doanh thu ở ${than} để so.`}
                  {gone > 0 && ` Ngoài ra ${formatMoney(gone)} của kỳ đó đến từ ${GONE[by === "brand" ? "brand" : "category"]} kỳ này không bán được món nào.`}
                </p>
              </>
            );
          }}
        </Panel>
        <Trends period={period} limit={10} className="lg:min-h-[680px]" />
      </div>

      <Panel title="Từng sản phẩm" query={products} isEmpty={({ report }) => report.rows.length === 0} empty={NO_SALES} className="px-0 [&>:first-child]:px-4" action={products.data && <Download name={`san-pham-${range.from}-${range.to}`} disabled={products.isPlaceholderData} text={() => toTabbedText(products.data.report, "product")} />}>
        {({ report }) => (
          <div className={cn("max-h-[70vh] overflow-y-auto")}>
            <ReportGrid report={report} groupBy="product" />
          </div>
        )}
      </Panel>
    </div>
  );
}
