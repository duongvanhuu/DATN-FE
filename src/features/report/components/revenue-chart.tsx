"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import type { RevenuePoint } from "@/lib/api-types";
import { formatCompact, formatDate, formatMoney } from "@/lib/format";

import { useRevenueByDay } from "../hooks";
import { addDays, type Range } from "../period";
import { Panel } from "./panel";

/** Kỳ này là thứ đang xem nên mang màu, kỳ trước chỉ để so nên màu xám. */
const NOW = "var(--color-primary)";
const BEFORE = "#87918d";

/** 2026-12-25 → 25/12 */
const shortDay = (day: string) => day.slice(5).split("-").reverse().join("/");

export function RevenueChart({ range }: { range: Range }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <Panel
      title="Doanh thu theo ngày"
      query={useRevenueByDay(range)}
      isEmpty={(points) => points.every((point) => point.netRevenue === 0 && point.previousNetRevenue === 0)}
      empty="Chưa có đơn nào giao xong trong khoảng này và kỳ trước."
      action={
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
          <LineKey color={NOW}>Kỳ này</LineKey>
          <LineKey color={BEFORE}>Kỳ trước</LineKey>
          <Button variant="link" size="inline" onClick={() => setAsTable(!asTable)}>
            {asTable ? "Xem biểu đồ" : "Xem dạng bảng"}
          </Button>
        </span>
      }
    >
      {(points) => (asTable ? <DayTable points={points} /> : <Chart points={points} />)}
    </Panel>
  );
}

function Chart({ points }: { points: RevenuePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-border)" />
        <XAxis dataKey="day" tickFormatter={shortDay} minTickGap={28} tickLine={false} axisLine={{ stroke: "var(--color-input)" }} tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
        <YAxis width="auto" tickFormatter={formatCompact} tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
        <Tooltip
          cursor={{ stroke: "var(--color-input)" }}
          isAnimationActive={false}
          content={({ active, payload }) => {
            const point: RevenuePoint | undefined = active ? payload[0]?.payload : undefined;
            return point && <DayTooltip point={point} days={points.length} />;
          }}
        />
        {/* Kỳ này vẽ sau để nằm trên */}
        <Line dataKey="previousNetRevenue" stroke={BEFORE} strokeWidth={2} dot={false} isAnimationActive={false} activeDot={{ r: 4, stroke: "var(--color-card)", strokeWidth: 2 }} />
        <Line dataKey="netRevenue" stroke={NOW} strokeWidth={2} dot={false} isAnimationActive={false} activeDot={{ r: 4, stroke: "var(--color-card)", strokeWidth: 2 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

function DayTooltip({ point, days }: { point: RevenuePoint; days: number }) {
  return (
    <div className="rounded-md border bg-card px-3 py-2 text-[13px] shadow-pop">
      <LineKey color={NOW}>
        <b className="font-medium">{formatMoney(point.netRevenue)}</b> <span className="text-muted-foreground">{formatDate(point.day)}</span>
      </LineKey>
      <LineKey color={BEFORE}>
        <b className="font-medium">{formatMoney(point.previousNetRevenue)}</b> <span className="text-muted-foreground">{formatDate(addDays(point.day, -days))}</span>
      </LineKey>
    </div>
  );
}

const LineKey = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <span className="flex items-center gap-1.5">
    <span aria-hidden className="h-0.5 w-3.5 shrink-0" style={{ background: color }} />
    <span>{children}</span>
  </span>
);

function DayTable({ points }: { points: RevenuePoint[] }) {
  return (
    <div className="max-h-[260px] overflow-y-auto">
      <Table className="[&_td]:py-1.5">
        <thead className="sticky top-0 bg-card">
          <tr>
            <th scope="col">Ngày</th>
            <th scope="col" className="text-right">Kỳ này</th>
            <th scope="col" className="text-right">Cùng ngày kỳ trước</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {points.map((point) => (
            <tr key={point.day}>
              <td>{formatDate(point.day)}</td>
              <td className="text-right">{formatMoney(point.netRevenue)}</td>
              <td className="text-right text-muted-foreground">{formatMoney(point.previousNetRevenue)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
