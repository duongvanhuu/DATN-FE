"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Notice } from "@/components/notice";
import { FormError } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import type { ApiError } from "@/lib/api-client";
import type { StockDoc, StockItem } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { lookupItems, stockDocKey, useStockDoc, useWarehouses } from "../hooks";
import { DOC_TYPE, type DocType, decodeItems, toDraft, toLine } from "../stock-doc";
import { DocStatus } from "./doc-status";
import { StockDocEditor } from "./stock-doc-editor";
import { StockDocView } from "./stock-doc-view";

const Loading = () => <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;

/** Tồn và kệ của các món ở một kho. Luôn hỏi lại khi mở phiếu, vì hai số này đổi liên tục. */
const useItemsAt = (warehouseId: number | undefined, skus: string[], key: unknown) =>
  useQuery<StockItem[], ApiError>({
    queryKey: ["admin", "inventory", "lookup", key, warehouseId],
    queryFn: () => lookupItems(skus, warehouseId ?? 0),
    enabled: warehouseId !== undefined,
    gcTime: 0,
    staleTime: Infinity,
  });

/** @param items món chọn sẵn từ trang Tồn kho, dạng `SKU:số lượng,SKU:số lượng` */
export function NewStockDoc({ type, warehouseId, items = "" }: { type: DocType; warehouseId?: number; items?: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const canWrite = useCan("inventory.write");
  const warehouses = useWarehouses();
  const [formNumber, setFormNumber] = useState(1);
  const active = (warehouses.data ?? []).filter((w) => w.isActive);
  const warehouse = active.find((w) => w.id === warehouseId) ?? active.at(0);
  const wanted = decodeItems(items);
  const stock = useItemsAt(
    warehouse?.id,
    wanted.map((item) => item.sku),
    items,
  );

  const error = warehouses.error ?? stock.error;
  if (error) return <FormError>{error.message}</FormError>;
  if (!canWrite) return <Notice heading="h2" title="Bạn không có quyền lập phiếu kho" />;
  if (warehouses.data && !warehouse) return <Notice heading="h2" title="Chưa có kho nào đang dùng">Thêm kho ở mục Các kho trước.</Notice>;
  if (!warehouse || !stock.data) return <Loading />;

  const quantities = new Map(wanted.map((item) => [item.sku, item.quantity]));
  return (
    <StockDocEditor
      // Next giữ trang cũ ẩn trong bộ nhớ. Không đổi key thì lần sau bấm "Nhập hàng" vẫn thấy phiếu vừa lưu
      key={`${type}-${warehouse.id}-${items}-${formNumber}`}
      initial={{
        type,
        warehouseId: warehouse.id,
        toWarehouseId: null,
        supplierId: null,
        supplierInvoice: "",
        expectedAt: "",
        note: "",
        lines: stock.data.map((item) => toLine(item, quantities.get(item.sku) ? formatNumber(quantities.get(item.sku) ?? 0) : "")),
      }}
      onCreated={(doc) => {
        if (type !== "STOCKTAKE") toast.success(`Đã lưu ${doc.code}`);
        queryClient.setQueryData(stockDocKey(doc.id), doc);
        setFormNumber(formNumber + 1);
        router.replace(`/admin/phieu-kho/${doc.id}`);
      }}
    />
  );
}

export function StockDocScreen({ id }: { id: number }) {
  const canWrite = useCan("inventory.write");
  const { data: doc, error } = useStockDoc(id);
  if (error) return <FormError>{error.message}</FormError>;
  if (!doc) return <Loading />;
  return (
    <>
      <p className="mb-3 flex flex-wrap items-center gap-2 text-base">
        <b>{doc.code}</b> {DOC_TYPE[doc.type]} <DocStatus status={doc.status} />
      </p>
      {canWrite && doc.status === "DRAFT" && doc.type !== "OPENING" ? <DraftEditor doc={doc} type={doc.type} /> : <StockDocView doc={doc} />}
    </>
  );
}

function DraftEditor({ doc, type }: { doc: StockDoc; type: DocType }) {
  const [opened] = useState(doc);
  const stock = useItemsAt(
    opened.warehouseId,
    opened.items.map((item) => item.sku),
    opened.id,
  );
  if (stock.error) return <FormError>{stock.error.message}</FormError>;
  if (!stock.data) return <Loading />;
  return <StockDocEditor doc={doc} initial={toDraft(opened, type, stock.data)} />;
}
