"use client";

import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CursorMeta, InventoryPatch, InventoryRow, Movement, PageMeta, paths, StockDoc, StockDocInput, StockDocRow, StockItem, Supplier, SupplierInput, Warehouse, WarehouseInput } from "@/lib/api-types";

/* Kho, nhà cung cấp */

export const useWarehouses = () =>
  useQuery<Warehouse[], ApiError>({
    queryKey: ["admin", "warehouses"],
    queryFn: async () => (await unwrap(api.GET("/admin/warehouses"))).data,
  });

export const saveWarehouse = (body: WarehouseInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/warehouses/{id}", { params: { path: { id } }, body }) : api.POST("/admin/warehouses", { body }));

/** @param enabled chỉ phiếu nhập mới cần nhà cung cấp */
export const useSuppliers = (enabled = true) =>
  useQuery<Supplier[], ApiError>({
    queryKey: ["admin", "suppliers"],
    queryFn: async () => (await unwrap(api.GET("/admin/suppliers"))).data,
    enabled,
  });

export const saveSupplier = (body: SupplierInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/suppliers/{id}", { params: { path: { id } }, body }) : api.POST("/admin/suppliers", { body }));

/* Tồn kho, thẻ kho */

const inventoryKey = ["admin", "inventory"];

export type InventoryQuery = NonNullable<paths["/admin/inventory"]["get"]["parameters"]["query"]>;

export const useInventory = (query: InventoryQuery) =>
  useQuery<{ data: InventoryRow[]; meta: PageMeta }, ApiError>({
    queryKey: [...inventoryKey, query],
    queryFn: () => unwrap(api.GET("/admin/inventory", { params: { query } })),
    placeholderData: keepPreviousData,
  });

export const patchInventory = ({ variantId, warehouseId }: InventoryRow, body: InventoryPatch) =>
  unwrap(api.PATCH("/admin/inventory/{variantId}/{warehouseId}", { params: { path: { variantId, warehouseId } }, body }));

export const useMovements = (variantId: number, warehouseId: number | undefined) =>
  useInfiniteQuery<{ data: Movement[]; meta: CursorMeta }, ApiError, Movement[], readonly unknown[], string | undefined>({
    queryKey: [...inventoryKey, "movements", variantId, warehouseId],
    queryFn: ({ pageParam }) => unwrap(api.GET("/admin/inventory/{variantId}/movements", { params: { path: { variantId }, query: { warehouseId, cursor: pageParam, limit: 30 } } })),
    initialPageParam: undefined,
    getNextPageParam: (last) => last.meta.nextCursor ?? undefined,
    select: ({ pages }) => pages.flatMap((page) => page.data),
    placeholderData: keepPreviousData,
  });

/* Phiếu kho */

/** Gợi ý khi gõ vào ô thêm món. Có cả món chưa từng vào kho. */
export const useStockItems = (keyword: string, warehouseId: number) =>
  useQuery<StockItem[], ApiError>({
    queryKey: [...inventoryKey, "items", warehouseId, keyword],
    queryFn: async ({ signal }) => (await unwrap(api.GET("/admin/inventory/variants", { params: { query: { q: keyword, warehouseId } }, signal }))).data,
    enabled: keyword.length >= 2,
    placeholderData: keepPreviousData,
  });

/** Đổi đúng SKU hoặc mã vạch ra món hàng, kèm tồn và kệ ở kho đang chọn. Mã không có thì không nằm trong kết quả. */
export const lookupItems = async (codes: string[], warehouseId: number): Promise<StockItem[]> =>
  codes.length === 0 ? [] : (await unwrap(api.POST("/admin/inventory/variants/lookup", { body: { warehouseId, codes } }))).data;

export type StockDocQuery = NonNullable<paths["/admin/stock-documents"]["get"]["parameters"]["query"]>;

export const useStockDocs = (query: StockDocQuery) =>
  useQuery<{ data: StockDocRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "stock-documents", query],
    queryFn: () => unwrap(api.GET("/admin/stock-documents", { params: { query } })),
    placeholderData: keepPreviousData,
  });

export const stockDocKey = (id: number) => ["admin", "stock-document", id];

export const useStockDoc = (id: number) =>
  useQuery<StockDoc, ApiError>({
    queryKey: stockDocKey(id),
    queryFn: async () => (await unwrap(api.GET("/admin/stock-documents/{id}", { params: { path: { id } } }))).data,
    // Đang gõ dở thì đừng tải lại ngầm rồi vẽ đè lên số vừa gõ
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

export const saveStockDoc = async (body: StockDocInput, id?: number): Promise<StockDoc> =>
  (await unwrap(id ? api.PUT("/admin/stock-documents/{id}", { params: { path: { id } }, body }) : api.POST("/admin/stock-documents", { body }))).data;

export const completeStockDoc = async (id: number): Promise<StockDoc> => (await unwrap(api.POST("/admin/stock-documents/{id}/completion", { params: { path: { id } } }))).data;

export const cancelStockDoc = async (id: number): Promise<StockDoc> => (await unwrap(api.POST("/admin/stock-documents/{id}/cancellation", { params: { path: { id } } }))).data;
