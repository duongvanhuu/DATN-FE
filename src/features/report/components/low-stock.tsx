"use client";

import { cn } from "cn";
import Link from "next/link";

import { useCan } from "@/features/account/hooks";
import { useInventory, useWarehouses } from "@/features/inventory/admin/hooks";
import { formatNumber } from "@/lib/format";

import { LoadError } from "./panel";

const SHOWN = 5;

/** Tồn lúc này, không theo khoảng ngày. Backend xếp sẵn theo độ gấp: hết sạch trước, rồi tới món còn ít nhất so với ngưỡng. */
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
          <p className="mt-0.5 text-[13px] text-muted-foreground">{formatNumber(data.meta.totalItems)} món dưới mức cần giữ, gấp nhất đứng trên.</p>
          <ul className="mt-3 divide-y border-t">
            {data.data.map((row) => (
              <li key={`${row.variantId}-${row.warehouseId}`} className="flex items-center justify-between gap-3 py-2">
                <span className="min-w-0">
                  <span title={row.productName} className="line-clamp-2 sm:line-clamp-1">
                    {row.productName}
                  </span>
                  <span className="block truncate text-[13px] text-muted-foreground">{[row.variantName ?? row.sku, warehouseName(row.warehouseId)].filter(Boolean).join(", ")}</span>
                </span>
                <span className="shrink-0 text-right tabular-nums">
                  {row.available > 0 ? (
                    <>
                      còn <b className="font-medium text-buy">{formatNumber(row.available)}</b>
                    </>
                  ) : (
                    <b className="font-medium text-buy">Hết sạch</b>
                  )}
                  <span className="block text-[13px] text-muted-foreground">30 ngày bán {formatNumber(row.soldLast30Days)}</span>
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
