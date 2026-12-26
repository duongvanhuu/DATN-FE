"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsStringLiteral, useQueryState } from "nuqs";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { useCan } from "@/features/account/hooks";
import type { RevenueReport as Report, RevenueRow } from "@/lib/api-types";
import { saveBlob } from "@/lib/files";
import { formatMoney, formatNumber } from "@/lib/format";

import { type GroupBy, useRevenueReport } from "../hooks";
import { compareParam } from "../period";
import { columnsOf, GROUPS, rowLabel, toExcelBlob, toTabbedText } from "../report-table";
import { usePeriod } from "../use-period";
import { LoadError } from "./panel";
import { Choice, PeriodPicker } from "./period-picker";

const GROUP_KEYS = Object.keys(GROUPS) as GroupBy[];

export function RevenueReport() {
  const period = usePeriod();
  const { range, compare } = period;
  const [groupBy, setGroupBy] = useQueryState("theo", parseAsStringLiteral(GROUP_KEYS).withDefault("day").withOptions({ history: "push" }));
  const { data, error, isPlaceholderData, refetch } = useRevenueReport(range, groupBy, compareParam(compare));

  return (
    <div className="flex flex-col gap-3">
      <PeriodPicker {...period} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="no-scrollbar flex max-w-full overflow-x-auto" role="group" aria-label="Mỗi dòng là một">
          {GROUP_KEYS.map((key) => (
            <Choice key={key} isOn={groupBy === key} onClick={() => void setGroupBy(key)}>
              {GROUPS[key]}
            </Choice>
          ))}
        </div>
        {data && data.report.rows.length > 0 && (
          <Button variant="plain" disabled={isPlaceholderData} onClick={() => saveBlob(toExcelBlob(toTabbedText(data.report, data.groupBy)), `doanh-thu-${range.from}-${range.to}.csv`)}>
            Tải bảng này
          </Button>
        )}
      </div>
      {error ? (
        <div className="rounded-lg bg-card p-4">
          <LoadError error={error} onRetry={() => void refetch()} />
        </div>
      ) : !data ? (
        <div className="h-72 animate-pulse rounded-lg bg-card" />
      ) : data.report.rows.length === 0 ? (
        <Notice heading="h2" title="Chưa có đơn nào giao xong trong khoảng này">
          Doanh thu tính theo ngày giao hàng xong, không theo ngày đặt.
        </Notice>
      ) : (
        <>
          <div className={cn(isPlaceholderData && "opacity-60")}>
            <ReportTable report={data.report} groupBy={data.groupBy} />
          </div>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Tính theo ngày giao hàng xong. Doanh thu = tiền hàng − giảm giá − hàng trả, đã gồm VAT, chưa gồm phí ship.
            {data.report.total.profit !== null && " Lãi gộp = doanh thu chưa VAT − giá vốn, giá vốn gồm cả hàng khách trả về bị hỏng."}
            {(data.groupBy === "product" || data.groupBy === "category") && " Một đơn có nhiều món nằm ở nhiều dòng, nên cộng cột Số đơn có thể lớn hơn dòng tổng."}
          </p>
          {!!data.report.total.itemsWithoutCost && (
            <p className="text-[13px] leading-relaxed text-buy">
              {formatNumber(data.report.total.itemsWithoutCost)} dòng hàng đã bán chưa có giá vốn, nên lãi thật thấp hơn số trong bảng. Dòng có dấu * là dòng có món như vậy. Lập phiếu nhập có ghi giá để những lần bán
              sau tính đúng.
            </p>
          )}
        </>
      )}
    </div>
  );
}

/** Cột đầu đứng yên khi cuộn ngang, để trên điện thoại vẫn biết số đang đọc là của dòng nào. */
// Cột đầu dính lại khi cuộn ngang nên phải có nền riêng. Các ô còn lại để trong, cho bóng báo "còn cột bị khuất" của khung bảng lộ ra
const FIRST = "sticky left-0 max-w-64 min-w-28";

function ReportTable({ report, groupBy }: { report: Report; groupBy: GroupBy }) {
  const columns = columnsOf(report);
  const canOpen = useCan("product.read") && groupBy === "product";
  const cells = (row: RevenueRow) =>
    columns.map(({ key, money }) => {
      const value = row[key] ?? 0;
      return (
        <td key={key} className={cn("text-right whitespace-nowrap", key === "netRevenue" && "font-medium", value < 0 && "text-buy")}>
          {money ? formatMoney(value) : formatNumber(value)}
          {key === "profit" && !!row.itemsWithoutCost && (
            <span className="text-buy" title="Có món chưa có giá vốn">
              <span aria-hidden="true">*</span>
              <span className="sr-only"> có món chưa có giá vốn</span>
            </span>
          )}
        </td>
      );
    });
  return (
    <Table>
      <thead>
        <tr>
          <th scope="col" className={cn(FIRST, "bg-card")}>
            {GROUPS[groupBy]}
          </th>
          {columns.map(({ key, label }) => (
            <th scope="col" key={key} className="text-right">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {/* Dòng tổng nằm trên: danh sách sản phẩm dài thì khỏi cuộn xuống cuối mới thấy */}
        <tr className="bg-primary-soft font-medium">
          <td className={cn(FIRST, "bg-primary-soft")}>{rowLabel(report.total, groupBy)}</td>
          {cells(report.total)}
        </tr>
        {report.rows.map((row) => (
          <tr key={row.key}>
            <td className={cn(FIRST, "bg-card")}>
              {canOpen ? (
                <Link href={`/admin/san-pham/${row.key}`} className="hover:text-primary">
                  {rowLabel(row, groupBy)}
                </Link>
              ) : (
                rowLabel(row, groupBy)
              )}
            </td>
            {cells(row)}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
