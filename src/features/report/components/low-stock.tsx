"use client";

import Link from "next/link";

import { useInventory, useWarehouses } from "@/features/inventory/admin/hooks";
import { formatNumber } from "@/lib/format";

import { Panel } from "./panel";

/** Tồn lúc này, không theo khoảng ngày. Lấy từ khối kho, nên bấm vào danh sách là thấy đúng những dòng này. */
export function LowStock() {
  const warehouses = useWarehouses().data ?? [];
  // Cửa hàng chỉ có một kho thì khỏi nhắc tên kho ở mọi dòng
  const warehouseName = (id: number) => (warehouses.length > 1 ? warehouses.find((w) => w.id === id)?.name : undefined);
  return (
    <Panel
      title="Sắp hết hàng"
      query={useInventory({ lowStock: true, size: 5 })}
      isEmpty={({ data }) => data.length === 0}
      empty="Không có món nào dưới mức cần nhập."
      action={
        <Link href="/admin/ton-kho?sap-het=true" className="text-[13px] text-link hover:underline">
          Xem cả danh sách
        </Link>
      }
    >
      {({ data }) => (
        <ul className="-my-2 divide-y">
          {data.map((row) => (
            <li key={`${row.variantId}-${row.warehouseId}`} className="flex justify-between gap-3 py-2">
              <span className="min-w-0">
                <span className="block truncate">{row.productName}</span>
                <span className="text-[13px] text-muted-foreground">
                  {[row.sku, warehouseName(row.warehouseId)].filter(Boolean).join(", ")}
                </span>
              </span>
              <span className="shrink-0 text-right">
                còn <b className="font-medium text-buy">{formatNumber(row.available)}</b>
                <span className="block text-[13px] text-muted-foreground">cần giữ {formatNumber(row.reorderPoint)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
