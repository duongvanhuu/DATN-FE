"use client";

import Link from "next/link";
import { parseAsNumberLiteral, useQueryState } from "nuqs";

import { Table } from "@/components/ui/table";
import { useCan } from "@/features/account/hooks";
import type { InventoryReport } from "@/lib/api-types";
import { formatDate, formatMoney, formatNumber, formatPercent, todayInVietnam } from "@/lib/format";

import { useInventoryReport } from "../../hooks";
import { tabbed } from "../../report-table";
import { Panel } from "../panel";
import { Choice } from "../period-picker";
import { ShareBar } from "../share-bar";
import { Download } from "./download";

const DAYS = [30, 60, 90, 180] as const;

/** Vốn đang nằm ở đâu, và bao nhiêu đọng ở hàng lâu không ai mua. Là số lúc này nên không có bộ chọn kỳ. */
export function InventoryTab() {
  const [days, setDays] = useQueryState("ngay", parseAsNumberLiteral(DAYS).withDefault(60).withOptions({ history: "push" }));
  const query = useInventoryReport(days);
  const data = query.data;
  return (
    <Panel
      title="Vốn đang nằm ở đâu"
      query={query}
      isEmpty={({ idleItems, stockValue }) => idleItems.length === 0 && !stockValue}
      empty={`Không món nào còn tồn mà ${days} ngày qua không ai đặt.`}
      action={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex text-[13px]" role="group" aria-label="Không ai đặt trong">
            {DAYS.map((value) => (
              <Choice key={value} isOn={days === value} onClick={() => void setDays(value)} className="h-9 px-2.5">
                {value} ngày
              </Choice>
            ))}
          </div>
          {data && data.idleItems.length > 0 && <Download name={`hang-dong-${days}-ngay-${todayInVietnam()}`} disabled={query.isPlaceholderData} text={() => sheet(data)} />}
        </div>
      }
    >
      {(report) => <Stock report={report} />}
    </Panel>
  );
}

function sheet({ idleItems }: InventoryReport) {
  const withMoney = idleItems.some((item) => item.value !== null);
  return tabbed(
    ["Mã hàng", "Sản phẩm", "Loại", "Còn tồn", ...(withMoney ? ["Tiền đọng"] : []), "Lần cuối có người đặt"],
    idleItems.map((item) => [item.sku, item.productName, item.variantName ?? "", item.onHand, ...(withMoney ? [item.value] : []), item.lastSoldAt ? formatDate(item.lastSoldAt) : "Chưa lần nào"]),
  );
}

function Stock({ report: { days, stockValue, idleValue, itemsWithoutCost, idleItems } }: { report: InventoryReport }) {
  const canSeeCard = useCan("inventory.read");
  const share = stockValue && idleValue !== null ? Math.round((idleValue / stockValue) * 1000) / 10 : null;
  const largest = Math.max(...idleItems.map((item) => item.value ?? 0), 1);
  const count = formatNumber(idleItems.length);
  return (
    <>
      <p className="mb-3 text-base font-medium text-balance">
        {idleItems.length === 0
          ? `Không món nào còn tồn mà ${days} ngày qua không ai đặt.`
          : share === null
            ? `${count} món còn tồn mà ${days} ngày qua không ai đặt.`
            : `${formatMoney(idleValue!)} trong ${formatMoney(stockValue!)} vốn (${formatPercent(share)}) nằm ở ${count} món ${days} ngày qua không ai đặt.`}
      </p>
      {share !== null && (
        <div className="mb-4">
          <div aria-hidden className="flex h-4 gap-0.5">
            <span className="bg-primary" style={{ width: `${100 - share}%` }} />
            <span className="min-w-1 flex-1 bg-buy" />
          </div>
          <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-1">
            <Amount color="bg-primary" label="Hàng đang quay vòng" value={stockValue! - idleValue!} />
            <Amount color="bg-buy" label="Hàng đọng" value={idleValue!} />
            <Amount label="Cả kho theo giá vốn" value={stockValue!} />
          </dl>
        </div>
      )}
      {!!itemsWithoutCost && <p className="mb-3 text-[13px] text-buy">{formatNumber(itemsWithoutCost)} loại hàng còn tồn chưa có giá vốn, nên giá trị tồn thật cao hơn số này.</p>}
      {idleItems.length > 0 && (
        <div className="-mx-4 border-t">
          <Table>
            <thead>
              <tr>
                <th scope="col">Món không ai đặt</th>
                <th scope="col" className="text-right">Còn tồn</th>
                {idleValue !== null && <th scope="col" className="text-right">Tiền đọng</th>}
                <th scope="col" className="text-right">Lần cuối có người đặt</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {idleItems.map((item) => (
                <tr key={item.variantId}>
                  <td className="min-w-52">
                    {canSeeCard ? (
                      <Link href={`/admin/ton-kho/the-kho?sku=${encodeURIComponent(item.sku)}`} className="hover:text-primary">
                        {item.productName}
                      </Link>
                    ) : (
                      item.productName
                    )}
                    <span className="block text-[13px] text-muted-foreground">{[item.variantName, item.sku].filter(Boolean).join(", ")}</span>
                  </td>
                  <td className="text-right">{formatNumber(item.onHand)}</td>
                  {idleValue !== null && (
                    <td className="w-48 text-right whitespace-nowrap">
                      {formatMoney(item.value ?? 0)}
                      <ShareBar percent={((item.value ?? 0) / largest) * 100} />
                    </td>
                  )}
                  <td className="text-right whitespace-nowrap">{item.lastSoldAt ? formatDate(item.lastSoldAt) : "Chưa lần nào"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </>
  );
}

const Amount = ({ label, value, color }: { label: string; value: number; color?: string }) => (
  <div className="flex items-center gap-1.5">
    {color && <span aria-hidden className={`size-2.5 ${color}`} />}
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="font-medium tabular-nums">{formatMoney(value)}</dd>
  </div>
);
