"use client";

import { cn } from "cn";
import Link from "next/link";

import { useCan } from "@/features/account/hooks";
import { useInventory, useWarehouses } from "@/features/inventory/admin/hooks";
import { daysLeft, describeDaysLeft } from "@/features/inventory/days-left";
import type { InventoryRow } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { LoadError } from "./panel";

const SHOWN = 5;

/** Vì sao món này đứng ở chỗ đó. Món đã hết sạch thì không còn ngày nào để tính. */
function stockPace({ available, soldLast30Days }: InventoryRow) {
  if (soldLast30Days === 0) return " · 30 ngày qua chưa bán";
  const days = daysLeft(available, soldLast30Days);
  return days === null ? "" : ` · ${describeDaysLeft(days)}`;
}

/** Tồn lúc này, không theo khoảng ngày. Backend xếp sẵn theo độ gấp: hết sạch trước, rồi tới món còn đủ bán ít ngày nhất, món 30 ngày qua không bán được đứng sau. */
export function LowStock({ className }: { className?: string }) {
  const warehouses = useWarehouses().data ?? [];
  // Cửa hàng chỉ có một kho thì khỏi nhắc tên kho ở mọi dòng
  const warehouseName = (id: number) => (warehouses.length > 1 ? warehouses.find((w) => w.id === id)?.name : undefined);
  const { data, error, refetch } = useInventory({ lowStock: true, size: SHOWN });
  const canImport = useCan("inventory.write");
  return (
    <section aria-labelledby="sap-het" className={cn("min-w-0 p-4", className)}>
      <h2 id="sap-het" className="font-medium">
        Sắp hết hàng
      </h2>
      {error ? (
        <LoadError error={error} onRetry={() => void refetch()} />
      ) : !data ? (
        <div className="mt-3 h-80 animate-pulse rounded-md bg-muted" />
      ) : data.data.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">Không có món nào dưới mức cần nhập.</p>
      ) : (
        <>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {formatNumber(data.meta.totalItems)} món đã xuống tới ngưỡng. Hết sạch đứng trên, rồi tới món còn đủ bán ít ngày nhất theo sức bán 30 ngày qua; món chưa bán được đứng sau.
          </p>
          <ul className="mt-3 divide-y border-t">
            {data.data.map((row) => (
              <li key={`${row.variantId}-${row.warehouseId}`} className="py-2">
                <span title={row.productName} className="line-clamp-2 sm:line-clamp-1">
                  {row.productName}
                </span>
                <span className="block truncate text-[13px] text-muted-foreground">{[row.variantName ?? row.sku, warehouseName(row.warehouseId)].filter(Boolean).join(", ")}</span>
                <span className="block text-[13px] tabular-nums">
                  <b className="font-medium text-buy">{row.available > 0 ? `còn ${formatNumber(row.available)}` : "Hết sạch"}</b>
                  {stockPace(row)} · ngưỡng {formatNumber(row.reorderPoint)}
                </span>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap gap-x-4 pt-2 text-[13px]">
            <Link href="/admin/ton-kho?sap-het=true" className="inline-flex min-h-8 items-center text-link hover:underline">
              Xem cả danh sách
            </Link>
            {canImport && (
              <Link href="/admin/phieu-kho/moi" className="inline-flex min-h-8 items-center text-link hover:underline">
                Lập phiếu nhập
              </Link>
            )}
          </p>
        </>
      )}
    </section>
  );
}
