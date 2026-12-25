"use client";

import { useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Supplier, SupplierInput, Warehouse, WarehouseInput } from "@/lib/api-types";

/* Kho, nhà cung cấp */

/** @param enabled chỉ người có quyền `inventory.read` mới xem được kho */
export const useWarehouses = (enabled = true) =>
  useQuery<Warehouse[], ApiError>({
    queryKey: ["admin", "warehouses"],
    queryFn: async () => (await unwrap(api.GET("/admin/warehouses"))).data,
    enabled,
  });

export const saveWarehouse = (body: WarehouseInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/warehouses/{id}", { params: { path: { id } }, body }) : api.POST("/admin/warehouses", { body }));

export const useSuppliers = (enabled = true) =>
  useQuery<Supplier[], ApiError>({
    queryKey: ["admin", "suppliers"],
    queryFn: async () => (await unwrap(api.GET("/admin/suppliers"))).data,
    enabled,
  });

export const saveSupplier = (body: SupplierInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/suppliers/{id}", { params: { path: { id } }, body }) : api.POST("/admin/suppliers", { body }));
