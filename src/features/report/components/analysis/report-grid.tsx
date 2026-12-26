"use client";

import { cn } from "cn";
import Link from "next/link";

import { Table } from "@/components/ui/table";
import { useCan } from "@/features/account/hooks";
import type { RevenueReport, RevenueRow } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

import type { GroupBy } from "../../hooks";
import { columnsOf, GROUPS, rowLabel } from "../../report-table";

/** Cột đầu đứng yên khi cuộn ngang, để trên điện thoại vẫn biết số đang đọc là của dòng nào. */
// Cột đầu dính lại khi cuộn ngang nên phải có nền riêng. Các ô còn lại để trong, cho bóng báo "còn cột bị khuất" của khung bảng lộ ra
const FIRST = "sticky left-0 max-w-64 min-w-36";

export function ReportGrid({ report, groupBy }: { report: RevenueReport; groupBy: GroupBy }) {
  const columns = columnsOf(report);
  const canOpen = useCan("product.read") && groupBy === "product";
  const cells = (row: RevenueRow) =>
    columns.map(({ key, money }) => {
      const value = row[key] ?? 0;
      return (
        <td key={key} className={cn("text-right whitespace-nowrap", key === "netRevenue" && "font-medium", key === "previousNetRevenue" && "text-muted-foreground", value < 0 && "text-buy")}>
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
    <>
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
      <p className="px-4 pt-3 text-[13px] leading-relaxed text-muted-foreground">
        Tính theo ngày giao hàng xong. Doanh thu = tiền hàng − giảm giá − hàng trả, đã gồm VAT, chưa gồm phí ship.
        {report.total.profit !== null && " Lãi gộp = doanh thu chưa VAT − giá vốn, giá vốn gồm cả hàng khách trả về bị hỏng."}
        {(groupBy === "product" || groupBy === "category") && " Một đơn có nhiều món nằm ở nhiều dòng, nên cộng cột Số đơn có thể lớn hơn dòng tổng."}
      </p>
      {!!report.total.itemsWithoutCost && (
        <p className="px-4 pt-1 text-[13px] leading-relaxed text-buy">
          {formatNumber(report.total.itemsWithoutCost)} dòng hàng đã bán chưa có giá vốn, nên lãi thật thấp hơn số trong bảng. Dòng có dấu * là dòng có món như vậy. Lập phiếu nhập có ghi giá để những lần bán sau tính đúng.
        </p>
      )}
    </>
  );
}
