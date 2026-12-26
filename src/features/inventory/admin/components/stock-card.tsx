"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { InventoryRow, Movement } from "@/lib/api-types";
import { formatDateTime, formatNumber } from "@/lib/format";

import { useInventory, useMovements } from "../hooks";

const MOVEMENT: Record<Movement["type"], string> = {
  OPENING: "Tồn đầu kỳ",
  PURCHASE_IN: "Nhập hàng",
  SALE_OUT: "Bán hàng",
  RETURN_IN: "Khách trả",
  TRANSFER_IN: "Chuyển đến",
  TRANSFER_OUT: "Chuyển đi",
  ADJUST: "Kiểm kho",
  DISPOSAL: "Xuất huỷ",
};

/** Thẻ kho của một món: còn bao nhiêu ở từng kho, và mọi lần số đó thay đổi. */
export function StockCard() {
  const [{ sku, warehouseId }, setFilter] = useQueryStates({ sku: parseAsString.withDefault(""), warehouseId: parseAsInteger }, { history: "push", urlKeys: { warehouseId: "kho" } });
  const { data, error } = useInventory({ q: sku, size: 100 });
  if (error) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  // Tìm kho khớp cả một phần SKU: gõ R-1K thì ra cả R-1K5
  const stocks = data.data.filter((row) => row.sku === sku);
  if (stocks.length === 0) {
    return (
      <Notice heading="h2" title={sku ? `${sku} chưa từng vào kho` : "Chưa chọn món nào"}>
        Mở thẻ kho bằng cách bấm vào SKU ở trang Tồn kho.
      </Notice>
    );
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-lg bg-card p-4">
        <h2 className="text-base font-bold">{sku}</h2>
        <p className="text-muted-foreground">
          {stocks[0].productName}
          {stocks[0].variantName && `, ${stocks[0].variantName}`}
        </p>
        <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-3">
          {stocks.map((stock) => (
            <StockSummary key={stock.warehouseId} stock={stock} />
          ))}
        </dl>
      </div>
      {stocks.length > 1 && (
        <select aria-label="Lọc theo kho" value={warehouseId ?? ""} onChange={(e) => void setFilter({ warehouseId: Number(e.target.value) || null })} className="h-10 self-start rounded-md border border-input bg-card px-2.5">
          <option value="">Thay đổi ở mọi kho</option>
          {stocks.map((stock) => (
            <option key={stock.warehouseId} value={stock.warehouseId}>
              Chỉ kho {stock.warehouseCode}
            </option>
          ))}
        </select>
      )}
      <Movements variantId={stocks[0].variantId} warehouseId={warehouseId ?? undefined} />
    </div>
  );
}

function StockSummary({ stock }: { stock: InventoryRow }) {
  return (
    <div>
      <dt className="text-[13px] text-muted-foreground">
        Kho {stock.warehouseCode}
        {stock.binLocation && `, kệ ${stock.binLocation}`}
      </dt>
      <dd>
        <b className="text-lg">{formatNumber(stock.onHand)}</b> trong kho, giữ cho đơn {formatNumber(stock.reserved)}, có thể bán <b className="font-medium">{formatNumber(stock.available)}</b>
      </dd>
    </div>
  );
}

function Movements({ variantId, warehouseId }: { variantId: number; warehouseId: number | undefined }) {
  const { data: movements, error, hasNextPage, fetchNextPage, isFetchingNextPage, isPlaceholderData } = useMovements(variantId, warehouseId);
  if (error) return <FormError>{error.message}</FormError>;
  if (!movements) return <div className="h-72 animate-pulse rounded-lg bg-card" />;
  if (movements.length === 0) return <Notice heading="h2" title="Chưa có thay đổi nào" />;
  return (
    <div className={cn(isPlaceholderData && "opacity-60")}>
      <Table>
        <thead>
          <tr>
            <th scope="col">Lúc</th>
            <th scope="col">Việc</th>
            <th scope="col">Chứng từ</th>
            <th scope="col">Kho</th>
            <th scope="col" className="text-right!">Thay đổi</th>
            <th scope="col" className="text-right!">Kho đó còn</th>
            <th scope="col">Người làm</th>
            <th scope="col">Ghi chú</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((m) => (
            <tr key={m.id}>
              <td className="whitespace-nowrap">{formatDateTime(m.createdAt)}</td>
              <td className="whitespace-nowrap">{MOVEMENT[m.type]}</td>
              <td className="whitespace-nowrap">
                {m.documentId ? (
                  <Link href={`/admin/phieu-kho/${m.documentId}`} className="text-link hover:underline">
                    {m.documentCode}
                  </Link>
                ) : (
                  m.orderCode
                )}
              </td>
              <td className="whitespace-nowrap">{m.warehouseCode}</td>
              <td className={cn("text-right font-medium tabular-nums", m.quantity < 0 ? "text-buy" : "text-primary")}>
                {m.quantity > 0 ? "+" : "−"}
                {formatNumber(Math.abs(m.quantity))}
              </td>
              <td className="text-right tabular-nums">{formatNumber(m.balanceAfter)}</td>
              <td className="whitespace-nowrap">{m.createdBy ?? "Hệ thống"}</td>
              <td className="max-w-72">{m.note}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      {hasNextPage && (
        <Button variant="plain" className="mt-3" disabled={isFetchingNextPage} onClick={() => void fetchNextPage()}>
          Xem thêm thay đổi cũ hơn
        </Button>
      )}
    </div>
  );
}
