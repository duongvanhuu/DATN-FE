"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { PAYMENT_LABELS } from "@/features/order/labels";
import type { CouponReport, CustomerMonth, OrderReport } from "@/lib/api-types";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";

import { useCouponReport, useCustomerReport, useOrderReport, usePaymentShares } from "../../hooks";
import { type Compare, compareParam, type Range } from "../../period";
import { pointLabels } from "../../point-labels";
import { comparisonName, partialNote, pointChange } from "../../series";
import { tabbed } from "../../report-table";
import type { Period } from "../../use-period";
import { Panel } from "../panel";
import { ShareBar } from "../share-bar";
import { BEFORE, columnShape, Key, NOW, PartialKey, TICK } from "../trend-chart";
import { Download } from "./download";

const REASONS: Record<OrderReport["returnReasons"][number]["reason"], string> = {
  DEFECTIVE: "Hàng lỗi",
  WRONG_ITEM: "Giao nhầm",
  NOT_AS_DESCRIBED: "Không đúng mô tả",
  CHANGED_MIND: "Đổi ý",
  OTHER: "Lý do khác",
};

const monthName = (month: string) => pointLabels(`${month}-01`, "month").label;

/** Khách có quay lại không, đơn hỏng ở đâu, mã giảm giá mang về bao nhiêu. */
export function CustomersTab({ period: { range, today, compare, preset } }: { period: Period }) {
  return (
    <div className="flex flex-col gap-3">
      <Customers range={range} today={today} />
      {/* Ba cách nhìn cùng một nhóm đơn: nằm chung một mặt */}
      <div className="grid divide-y rounded-lg bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
        <Returns range={range} compare={compare} than={comparisonName(preset, compare)} />
        <Payments range={range} />
      </div>
      <Coupons range={range} />
    </div>
  );
}

function Customers({ range, today }: { range: Range; today: string }) {
  const query = useCustomerReport(range);
  const [asTable, setAsTable] = useState(false);
  const data = query.data;
  return (
    <Panel
      title="Khách có quay lại không"
      query={query}
      isEmpty={({ customers }) => customers === 0}
      empty="Chưa có khách nào đặt trong khoảng này."
      action={
        data && (
          <Download
            name={`khach-${range.from}-${range.to}`}
            disabled={query.isPlaceholderData}
            text={() => tabbed(["Tháng", "Khách mới", "Khách quay lại"], data.months.map((row) => [monthName(row.month), row.newCustomers, row.returningCustomers]))}
          />
        )
      }
    >
      {({ months, customers, repeatCustomers, repeatPercent }) => {
        const rows = months.map((row) => ({ ...row, partial: partialNote(`${row.month}-01`, "month", range, today) }));
        return (
          <>
            <p className="mb-3 text-base font-medium text-balance">
              {formatNumber(customers)} khách mua trong kỳ, {formatNumber(repeatCustomers)} người trong đó ({formatPercent(repeatPercent ?? 0)}) đã mua từ hai đơn trở lên.
            </p>
            <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]">
              <Key kind="bar" color={NOW}>Khách quay lại</Key>
              <Key kind="bar" color={BEFORE}>Khách mới</Key>
              {rows.some((row) => row.partial) && <PartialKey />}
              <Button variant="link" size="inline" className="ml-auto min-h-8" onClick={() => setAsTable(!asTable)}>
                {asTable ? "Xem biểu đồ" : "Xem dạng bảng"}
              </Button>
            </div>
            {asTable ? <MonthTable months={rows} /> : <MonthChart months={rows} />}
            <p className="mt-2 text-[13px] text-muted-foreground">Một số điện thoại là một khách. Tính theo ngày đặt, bỏ đơn huỷ.</p>
          </>
        );
      }}
    </Panel>
  );
}

type MonthRow = CustomerMonth & { partial?: string };

function MonthChart({ months }: { months: MonthRow[] }) {
  return (
    <ResponsiveContainer width="100%" height={240} initialDimension={{ width: 600, height: 240 }}>
      <BarChart data={months.map((row) => ({ ...row, tick: pointLabels(`${row.month}-01`, "month").tick }))} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-border)" />
        <XAxis dataKey="tick" minTickGap={12} tickLine={false} axisLine={{ stroke: "var(--color-input)" }} tick={TICK} />
        <YAxis width="auto" allowDecimals={false} tickLine={false} axisLine={false} tick={TICK} />
        <Tooltip
          cursor={{ fill: "var(--color-muted)" }}
          isAnimationActive={false}
          content={({ active, payload }) => {
            const row: MonthRow | undefined = active ? payload[0]?.payload : undefined;
            return (
              row && (
                <div className="rounded-md border bg-card px-3 py-2 text-[13px] shadow-pop">
                  <p className="mb-1 text-muted-foreground">{monthName(row.month)}</p>
                  {row.partial && <p className="mb-1 font-medium">{row.partial}</p>}
                  <p>Khách quay lại <b className="font-medium">{formatNumber(row.returningCustomers)}</b></p>
                  <p>Khách mới <b className="font-medium">{formatNumber(row.newCustomers)}</b></p>
                </div>
              )
            );
          }}
        />
        <Bar dataKey="returningCustomers" stackId="khach" fill={NOW} shape={columnShape} maxBarSize={36} isAnimationActive={false} />
        <Bar dataKey="newCustomers" stackId="khach" fill={BEFORE} shape={columnShape} maxBarSize={36} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}

const MonthTable = ({ months }: { months: MonthRow[] }) => (
  <div className="h-60 overflow-y-auto">
    <Table className="[&_td]:py-1.5">
      <thead className="sticky top-0 bg-card">
        <tr>
          <th scope="col">Tháng</th>
          <th scope="col" className="text-right">Khách mới</th>
          <th scope="col" className="text-right">Khách quay lại</th>
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {months.map((row) => (
          <tr key={row.month}>
            <td>
              {monthName(row.month)}
              {row.partial && <span className="block text-[13px] text-muted-foreground">{row.partial}</span>}
            </td>
            <td className="text-right">{formatNumber(row.newCustomers)}</td>
            <td className="text-right">{formatNumber(row.returningCustomers)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  </div>
);

/** Hai cột: tỷ lệ huỷ, trả và lý do trả. */
function Returns({ range, compare, than }: { range: Range; compare: Compare; than: string }) {
  return (
    <Panel title="Đơn huỷ, đơn trả" className="rounded-none bg-transparent md:col-span-2" query={useOrderReport(range, compareParam(compare))} isEmpty={({ orders }) => orders === 0} empty="Chưa có đơn nào đặt trong khoảng này.">
      {(report) => {
        const main = report.returnReasons[0];
        const reasons = report.returnReasons.reduce((sum, row) => sum + row.count, 0);
        return (
          <>
            <p className="mb-3 font-medium text-balance">
              Cứ 100 đơn đặt thì huỷ {formatNumber(report.cancelPercent ?? 0)}.
              {main ? ` Trả hàng nhiều nhất vì ${REASONS[main.reason].toLowerCase()} (${formatNumber(main.count)} trên ${formatNumber(reasons)} yêu cầu).` : " Chưa có yêu cầu trả hàng nào."}
            </p>
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <dl className="flex flex-col gap-4">
                <Rate label="Tỷ lệ huỷ" percent={report.cancelPercent} previous={report.previousCancelPercent} than={than} detail={`${formatNumber(report.cancelledOrders)} đơn huỷ trên ${formatNumber(report.orders)} đơn đặt trong kỳ`} />
                <Rate label="Tỷ lệ trả" percent={report.returnPercent} previous={report.previousReturnPercent} than={than} detail={`${formatNumber(report.returnedOrders)} trên ${formatNumber(report.deliveredOrders)} đơn đặt trong kỳ và đã giao`} />
              </dl>
              {report.returnReasons.length > 0 && (
                <ul aria-label="Lý do trả hàng" className="flex flex-col gap-3">
                  {report.returnReasons.map(({ reason, count }) => (
                    <li key={reason}>
                      <div className="flex justify-between gap-3">
                        <span>{REASONS[reason]}</span>
                        <b className="font-medium tabular-nums">{formatNumber(count)}</b>
                      </div>
                      <ShareBar percent={(count / main.count) * 100} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* Kỳ trước đã có thêm thời gian để bị trả, nên chỉ chiều giảm mới cần dè chừng */}
            {(pointChange(report.returnPercent, report.previousReturnPercent) ?? 0) < 0 && (
              <p className="mt-3 text-[13px] text-muted-foreground">Tỷ lệ trả giảm có thể chỉ vì đơn mới giao chưa kịp bị trả. Xem lại kỳ này sau vài tuần mới chắc.</p>
            )}
          </>
        );
      }}
    </Panel>
  );
}

function Rate({ label, percent, previous, than, detail }: { label: string; percent: number | null; previous: number | null; than: string; detail: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-xl font-bold tabular-nums">{percent === null ? "Chưa có" : formatPercent(percent)}</dd>
      {percent !== null && (
        <dd className="text-[13px] text-muted-foreground tabular-nums">
          <Points change={pointChange(percent, previous)} previous={previous} than={than} />
        </dd>
      )}
      <dd className="text-[13px] text-muted-foreground">{detail}</dd>
    </div>
  );
}

/** Tỷ lệ huỷ, trả so với kỳ so sánh, tính bằng điểm phần trăm. Giảm là tốt nên giảm mang màu của tăng trưởng. */
function Points({ change, previous, than }: { change: number | null; previous: number | null; than: string }) {
  if (change === null || previous === null) return <>Chưa có đơn ở {than} để so</>;
  if (change === 0) return <>Bằng {than}</>;
  const Arrow = change > 0 ? ArrowUp : ArrowDown;
  return (
    <>
      <span className={change > 0 ? "text-buy" : "text-primary"}>
        <Arrow size={13} aria-hidden className="mr-0.5 inline align-[-2px]" />
        {change > 0 ? "Tăng" : "Giảm"} {formatNumber(Math.abs(change))} điểm
      </span>
      , {than} là {formatPercent(previous)}
    </>
  );
}

function Payments({ range }: { range: Range }) {
  return (
    <Panel title="Cách khách trả tiền" className="rounded-none bg-transparent" query={usePaymentShares(range)} isEmpty={(shares) => shares.length === 0} empty="Chưa có đơn nào giao xong trong khoảng này.">
      {(shares) => (
        <ul className="flex flex-col gap-3">
          {shares.map(({ method, orders, percent, amount }) => (
            <li key={method}>
              <div className="flex justify-between gap-3">
                <span>{PAYMENT_LABELS[method]}</span>
                <b className="font-medium tabular-nums">{formatPercent(percent)}</b>
              </div>
              <ShareBar percent={percent} />
              <p className="mt-1 text-[13px] text-muted-foreground">
                {formatNumber(orders)} đơn đã giao, {formatMoney(amount)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

const average = (total: number, count: number) => (count ? Math.round(total / count) : 0);

function Coupons({ range }: { range: Range }) {
  const query = useCouponReport(range);
  const data = query.data;
  return (
    <Panel
      title="Mã giảm giá mang về bao nhiêu"
      query={query}
      isEmpty={({ coupons }) => coupons.length === 0}
      empty="Chưa đơn nào giao xong trong khoảng này có dùng mã."
      action={data && data.coupons.length > 0 && <Download name={`ma-giam-gia-${range.from}-${range.to}`} disabled={query.isPlaceholderData} text={() => couponSheet(data)} />}
    >
      {(report) => <CouponTable report={report} />}
    </Panel>
  );
}

const couponSheet = ({ coupons }: CouponReport) =>
  tabbed(
    ["Mã", "Tên", "Số đơn", "Tiền đã giảm", "Doanh thu", "Trung bình một đơn"],
    coupons.map((row) => [row.code, row.name, row.uses, row.discountAmount, row.netRevenue, average(row.netRevenue, row.uses)]),
  );

function CouponTable({ report: { coupons, ordersWithoutCoupon, averageOrderValueWithoutCoupon } }: { report: CouponReport }) {
  const uses = coupons.reduce((sum, row) => sum + row.uses, 0);
  const revenue = coupons.reduce((sum, row) => sum + row.netRevenue, 0);
  const rows = [...coupons].sort((a, b) => b.netRevenue - a.netRevenue);
  return (
    <>
      <p className="mb-3 text-base font-medium text-balance">
        Đơn dùng mã trung bình {formatMoney(average(revenue, uses))}
        {ordersWithoutCoupon > 0 ? `, đơn không dùng mã ${formatMoney(averageOrderValueWithoutCoupon)}.` : "; kỳ này không có đơn nào không dùng mã để so."}
      </p>
      <div className="-mx-4 border-t">
        <Table>
          <thead>
            <tr>
              <th scope="col">Mã</th>
              <th scope="col" className="text-right">Số đơn</th>
              <th scope="col" className="text-right">Tiền đã giảm</th>
              <th scope="col" className="text-right">Doanh thu</th>
              <th scope="col" className="text-right">Trung bình một đơn</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((row) => (
              <tr key={row.couponId}>
                <td className="min-w-40">
                  <b className="font-medium">{row.code}</b>
                  <span className="block text-[13px] text-muted-foreground">{row.name}</span>
                </td>
                <td className="text-right">{formatNumber(row.uses)}</td>
                <td className="text-right whitespace-nowrap">{formatMoney(row.discountAmount)}</td>
                <td className="text-right whitespace-nowrap">{formatMoney(row.netRevenue)}</td>
                <td className="text-right whitespace-nowrap">{formatMoney(average(row.netRevenue, row.uses))}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <p className="pt-2 text-[13px] text-muted-foreground">
        Chỉ tính đơn đã giao. Tiền đã giảm gồm cả phí ship được giảm. Đơn dùng mã lớn hơn chưa chắc là nhờ mã: mã có mức đơn tối thiểu thì đơn dùng mã đương nhiên lớn hơn.
      </p>
    </>
  );
}
