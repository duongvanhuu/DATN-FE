"use client";

import { useState } from "react";
import { Bar, type BarShapeProps, CartesianGrid, ComposedChart, Line, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { formatCompact } from "@/lib/format";

/** Kỳ này là thứ đang xem nên mang màu, kỳ so sánh chỉ để đối chiếu nên màu xám. */
export const NOW = "var(--color-primary)";
export const BEFORE = "#87918d";
export const TICK = { fill: "var(--color-muted-foreground)", fontSize: 12 };

export type TrendPoint = {
  key: string;
  /** Chữ ngắn dưới trục */
  tick: string;
  /** Tên đầy đủ, hiện khi rê chuột và trong bảng */
  label: string;
  value: number;
  previous: number;
  /** Có khi cột này chưa đủ ngày, ghi rõ gồm những ngày nào */
  partial?: string;
};

/** Cột chưa đủ ngày tô nhạt, để khỏi đọc thành doanh thu tụt. */
export const columnShape = (props: BarShapeProps) => <Rectangle {...props} fillOpacity={(props.payload as { partial?: string }).partial ? 0.4 : 1} />;

export const PartialKey = () => (
  <span className="flex items-center gap-1.5">
    <span aria-hidden className="size-2.5 shrink-0 opacity-40" style={{ background: NOW }} />
    <span>Nhạt: chưa trọn</span>
  </span>
);

type Props = { points: TrendPoint[]; format: (value: number) => string; previousName: string; unit: string };

/** Cột cho kỳ này, đường mờ cho kỳ so sánh. Người dùng trình đọc màn hình hay muốn đọc số thì chuyển sang bảng. */
export function TrendChart({ points, format, previousName, unit }: Props) {
  const [asTable, setAsTable] = useState(false);
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
        <Key kind="bar">Kỳ này</Key>
        <Key kind="line">{previousName}</Key>
        {points.some((point) => point.partial) && <PartialKey />}
        <Button variant="link" size="inline" className="ml-auto min-h-8" onClick={() => setAsTable(!asTable)}>
          {asTable ? "Xem biểu đồ" : "Xem dạng bảng"}
        </Button>
      </div>
      {asTable ? (
        <div className="h-64 overflow-y-auto">
          <Table className="[&_td]:py-1.5">
            <thead className="sticky top-0 bg-card">
              <tr>
                <th scope="col">{unit}</th>
                <th scope="col" className="text-right">Kỳ này</th>
                <th scope="col" className="text-right">{previousName}</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {points.map((point) => (
                <tr key={point.key}>
                  <td>
                    {point.label}
                    {point.partial && <span className="block text-[13px] text-muted-foreground">{point.partial}</span>}
                  </td>
                  <td className="text-right whitespace-nowrap">{format(point.value)}</td>
                  <td className="text-right whitespace-nowrap text-muted-foreground">{format(point.previous)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={256} initialDimension={{ width: 600, height: 256 }}>
          <ComposedChart data={points} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis dataKey="tick" minTickGap={12} tickLine={false} axisLine={{ stroke: "var(--color-input)" }} tick={TICK} />
            <YAxis width="auto" tickFormatter={formatCompact} allowDecimals={false} tickLine={false} axisLine={false} tick={TICK} />
            <Tooltip
              cursor={{ fill: "var(--color-muted)" }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const point: TrendPoint | undefined = active ? payload[0]?.payload : undefined;
                return (
                  point && (
                    <div className="rounded-md border bg-card px-3 py-2 text-[13px] shadow-pop">
                      <p className="mb-1 text-muted-foreground">{point.label}</p>
                      {point.partial && <p className="mb-1 font-medium">{point.partial}</p>}
                      <Key kind="bar">
                        Kỳ này <b className="font-medium">{format(point.value)}</b>
                      </Key>
                      <Key kind="line">
                        {previousName} <b className="font-medium">{format(point.previous)}</b>
                      </Key>
                    </div>
                  )
                );
              }}
            />
            <Bar dataKey="value" fill={NOW} shape={columnShape} maxBarSize={36} isAnimationActive={false} />
            <Line dataKey="previous" stroke={BEFORE} strokeWidth={2} dot={points.length === 1} isAnimationActive={false} activeDot={{ r: 4, stroke: "var(--color-card)", strokeWidth: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export const Key = ({ kind, color, children }: { kind: "bar" | "line"; color?: string; children: React.ReactNode }) => (
  <span className="flex items-center gap-1.5">
    <span aria-hidden className={kind === "bar" ? "size-2.5 shrink-0" : "h-0.5 w-3.5 shrink-0"} style={{ background: color ?? (kind === "bar" ? NOW : BEFORE) }} />
    <span>{children}</span>
  </span>
);
