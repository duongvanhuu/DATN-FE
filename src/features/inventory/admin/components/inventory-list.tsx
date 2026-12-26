"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsBoolean, parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { ApiError } from "@/lib/api-client";
import type { InventoryPatch, InventoryRow } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";

import { daysLeft, describeDaysLeft } from "../../days-left";
import { patchInventory, useInventory, useWarehouses } from "../hooks";
import { encodeItems, parseCount } from "../stock-doc";

const params = {
  q: parseAsString.withDefault(""),
  warehouseId: parseAsInteger,
  lowStock: parseAsBoolean.withDefault(false),
  page: parseAsInteger.withDefault(1),
};

const SELECT = "h-10 rounded-md border border-input bg-card px-2.5";

/** Còn thiếu bao nhiêu mới tới ngưỡng, đã trừ phần đang về để không đặt hai lần. */
const suggestedQuantity = (row: InventoryRow) => Math.max(row.reorderPoint - row.available - row.incoming, 0);

/** Mỗi dòng là một biến thể ở một kho. Số tồn chỉ xem, muốn đổi thì lập phiếu. */
export function InventoryList() {
  const canWrite = useCan("inventory.write");
  const warehouses = useWarehouses().data ?? [];
  const [filter, setFilter] = useQueryStates(params, { history: "push", urlKeys: { warehouseId: "kho", lowStock: "sap-het", page: "trang" } });
  const [selected, setSelected] = useState<{ sku: string; quantity: number }[]>([]);
  const change = (patch: Partial<typeof filter>) => {
    setSelected([]);
    void setFilter({ page: null, ...patch });
  };

  const scope = { q: filter.q || undefined, warehouseId: filter.warehouseId ?? undefined };
  const { data, error, isPlaceholderData } = useInventory({ ...scope, lowStock: filter.lowStock, page: filter.page, size: 30 });
  const lowCount = useInventory({ ...scope, lowStock: true, size: 1 }).data?.meta.totalItems;

  const rows = data?.data ?? [];
  // Một phiếu nhập chỉ vào một kho, nên phải biết đang xem kho nào mới cho chọn
  const targetId = filter.warehouseId ?? (warehouses.length === 1 ? warehouses[0].id : null);
  const canPick = canWrite && targetId !== null;
  const showCost = rows.some((row) => row.avgCost !== null);
  const isSelected = (row: InventoryRow) => selected.some((item) => item.sku === row.sku);
  const toggle = (row: InventoryRow) => setSelected(isSelected(row) ? selected.filter((item) => item.sku !== row.sku) : [...selected, { sku: row.sku, quantity: suggestedQuantity(row) }]);

  return (
    <>
      <form
        className="mb-3 flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          change({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() });
        }}
      >
        <input key={filter.q} name="q" type="search" defaultValue={filter.q} placeholder="SKU, mã hoặc tên sản phẩm" aria-label="Tìm trong kho" className={cn(SELECT, "min-w-0 flex-[1_1_240px]")} />
        {warehouses.length > 1 && (
          <select aria-label="Kho" value={filter.warehouseId ?? ""} onChange={(e) => change({ warehouseId: Number(e.target.value) || null })} className={SELECT}>
            <option value="">Mọi kho</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        )}
        <Button type="submit" variant="outline">
          Tìm
        </Button>
        <span className="flex" role="group" aria-label="Lọc theo mức tồn">
          {[false, true].map((low) => (
            <button
              key={String(low)}
              type="button"
              aria-pressed={filter.lowStock === low}
              onClick={() => change({ lowStock: low })}
              className={cn("h-10 border border-input bg-card px-3 first:rounded-l-md last:-ml-px last:rounded-r-md", filter.lowStock === low && "z-1 border-primary bg-primary-soft font-bold text-primary")}
            >
              {low ? `Sắp hết${lowCount === undefined ? "" : ` (${formatNumber(lowCount)})`}` : "Tất cả"}
            </button>
          ))}
        </span>
      </form>
      <FormError className="mb-3">{error?.message}</FormError>
      {canWrite && filter.lowStock && !canPick && warehouses.length > 1 && <p className="mb-3 text-muted-foreground">Chọn một kho để tích món rồi lập phiếu nhập luôn từ danh sách này.</p>}
      {canPick && selected.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-3 rounded-lg border border-primary bg-primary-soft px-3 py-2">
          <b>Đã chọn {selected.length} món</b>
          <Link href={`/admin/phieu-kho/moi?loai=PURCHASE&kho=${targetId}&mon=${encodeURIComponent(encodeItems(selected))}`} className={buttonVariants({ size: "sm" })}>
            Lập phiếu nhập
          </Link>
          <span className="text-muted-foreground">Số lượng điền sẵn cho đủ ngưỡng, sửa lại được.</span>
          <Button variant="link" size="inline" className="ml-auto" onClick={() => setSelected([])}>
            Bỏ chọn
          </Button>
        </div>
      )}
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data && rows.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={filter.lowStock ? "Không có món nào sắp hết" : "Không có món nào khớp"}>
          {!filter.lowStock && "Trang này chỉ liệt kê món đã từng vào kho hoặc đang có trên phiếu nhập."}
        </EmptyList>
      )}
      {data && rows.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Table>
            <thead>
              <tr>
                {canPick && <th scope="col" className="w-8" />}
                <th scope="col" className="sticky left-0 bg-card">Hàng</th>
                <th scope="col">Kho</th>
                <th scope="col" className="text-right!">Tồn</th>
                <th scope="col" className="text-right!">Đang giữ</th>
                <th scope="col" className="text-right!">Có thể bán</th>
                <th scope="col" className="text-right!">Đang về</th>
                <th scope="col" className="text-right!">Bán 30 ngày</th>
                <th scope="col" className="text-right!">Báo khi còn</th>
                <th scope="col">Kệ</th>
                {showCost && <th scope="col" className="text-right!">Giá vốn</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={`${row.variantId}-${row.warehouseId}`}>
                  {canPick && (
                    <td>
                      <input type="checkbox" aria-label={`Chọn ${row.sku}`} checked={isSelected(row)} onChange={() => toggle(row)} className="size-4 accent-primary" />
                    </td>
                  )}
                  <td className="sticky left-0 min-w-44 bg-card md:min-w-64">
                    <Link href={`/admin/ton-kho/the-kho?sku=${encodeURIComponent(row.sku)}`} className="font-medium text-link hover:underline">
                      {row.sku}
                    </Link>
                    <span className="block text-[13px] text-muted-foreground">
                      {row.productName}
                      {row.variantName && `, ${row.variantName}`}
                    </span>
                  </td>
                  <td className="whitespace-nowrap">{row.warehouseCode}</td>
                  <td className="text-right tabular-nums">{formatNumber(row.onHand)}</td>
                  <td className="text-right tabular-nums">{formatNumber(row.reserved)}</td>
                  <td className="text-right whitespace-nowrap tabular-nums">
                    <b className="font-medium">{formatNumber(row.available)}</b>
                    <StockWarning row={row} />
                  </td>
                  <td className="text-right tabular-nums">{formatNumber(row.incoming)}</td>
                  <td className="text-right tabular-nums">
                    {formatNumber(row.soldLast30Days)}
                    <DaysLeft row={row} />
                  </td>
                  <EditableCells row={row} canWrite={canWrite} />
                  {showCost && <td className="text-right whitespace-nowrap tabular-nums">{row.avgCost ? formatMoney(row.avgCost) : <span className="text-muted-foreground">Chưa có</span>}</td>}
                </tr>
              ))}
            </tbody>
          </Table>
          <Pager meta={data.meta} onPage={(page) => void setFilter({ page })} />
        </div>
      )}
    </>
  );
}

/** Chỉ ghi ở món đã xuống tới ngưỡng: món còn dồi dào thì số ngày không giúp quyết định gì. */
function DaysLeft({ row }: { row: InventoryRow }) {
  const days = row.available <= row.reorderPoint ? daysLeft(row.available, row.soldLast30Days) : null;
  return days === null ? null : <span className="block text-xs whitespace-nowrap text-muted-foreground">{describeDaysLeft(days)}</span>;
}

function StockWarning({ row }: { row: InventoryRow }) {
  if (row.available > row.reorderPoint) return null;
  return <span className={cn("block text-xs", row.available <= 0 ? "font-medium text-buy" : "text-[#8a5a00]")}>{row.available <= 0 ? "Hết hàng" : "Sắp hết"}</span>;
}

/** Ngưỡng và kệ sửa ngay trong bảng: Enter hoặc bấm ra ngoài là lưu, Esc là bỏ. */
function EditableCells({ row, canWrite }: { row: InventoryRow; canWrite: boolean }) {
  const refresh = useAfterSave(["admin", "inventory"]);
  const bin = row.binLocation ?? "";
  if (!canWrite) {
    return (
      <>
        <td className="text-right tabular-nums">{formatNumber(row.reorderPoint)}</td>
        <td className="whitespace-nowrap">{bin}</td>
      </>
    );
  }
  const save = async (patch: InventoryPatch) => {
    await patchInventory(row, patch);
    toast.success(`Đã lưu ${row.sku}`);
    await refresh();
  };
  return (
    <>
      <td className="text-right">
        <CellInput
          key={row.reorderPoint}
          label={`Báo sắp hết khi ${row.sku} ở ${row.warehouseCode} còn`}
          value={formatNumber(row.reorderPoint)}
          inputMode="numeric"
          className="w-20 text-right tabular-nums"
          onSave={async (text) => {
            const reorderPoint = text === "" ? 0 : parseCount(text);
            if (reorderPoint === null) throw new Error("Ngưỡng phải là số nguyên");
            await save({ reorderPoint });
          }}
        />
      </td>
      <td>
        <CellInput key={bin} label={`Kệ của ${row.sku} ở ${row.warehouseCode}`} value={bin} maxLength={30} className="w-24" onSave={(binLocation) => save({ binLocation })} />
      </td>
    </>
  );
}

function CellInput({ label, value, className, onSave, ...input }: { label: string; value: string; className: string; onSave: (text: string) => Promise<void>; inputMode?: "numeric"; maxLength?: number }) {
  return (
    <input
      {...input}
      aria-label={label}
      defaultValue={value}
      onBlur={async ({ currentTarget }) => {
        const text = currentTarget.value.trim();
        if (text === value) return;
        try {
          await onSave(text);
        } catch (error) {
          toast.error(error instanceof ApiError || error instanceof Error ? error.message : "Chưa lưu được");
          currentTarget.value = value;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") event.currentTarget.value = value;
        if (event.key === "Escape" || event.key === "Enter") event.currentTarget.blur();
      }}
      className={cn("h-8 rounded-md border bg-transparent px-2 text-base hover:border-input focus:border-input md:text-sm", className)}
    />
  );
}
