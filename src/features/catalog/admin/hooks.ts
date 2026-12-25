"use client";

import { keepPreviousData, type QueryKey, queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type {
  AdminBrand,
  AdminCategory,
  AdminProduct,
  AdminProductInput,
  AdminProductRow,
  BrandInput,
  BulkProductPatch,
  BulkResult,
  CategoryInput,
  CategorySpecInput,
  CustomerGroup,
  PageMeta,
  paths,
  SpecDef,
  TaxClass,
  Warehouse,
} from "@/lib/api-types";

export type ProductQuery = NonNullable<paths["/admin/products"]["get"]["parameters"]["query"]>;

/* Sản phẩm */

export const useAdminProducts = (query: ProductQuery) =>
  useQuery<{ data: AdminProductRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "products", query],
    queryFn: () => unwrap(api.GET("/admin/products", { params: { query } })),
    placeholderData: keepPreviousData,
  });

/** Không có mã là đang thêm mới, không có gì để tải. */
export const useAdminProduct = (productId: number | undefined) =>
  useQuery<AdminProduct | null, ApiError>({
    queryKey: ["admin", "product", productId],
    queryFn: async () => (productId ? (await unwrap(api.GET("/admin/products/{productId}", { params: { path: { productId } } }))).data : null),
    // Đang sửa dở mà tải lại ngầm thì `version` nhảy theo, lúc lưu sẽ đè lên bản của người khác
    staleTime: Infinity,
    gcTime: 0,
  });

export const saveProduct = async (body: AdminProductInput, productId?: number): Promise<AdminProduct> =>
  (await unwrap(productId ? api.PUT("/admin/products/{productId}", { params: { path: { productId } }, body }) : api.POST("/admin/products", { body }))).data;

export function useBulkPatchProducts() {
  const refresh = useRefresh(["admin", "products"]);
  return useMutation<BulkResult, ApiError, BulkProductPatch>({
    mutationFn: async (body) => (await unwrap(api.PATCH("/admin/products", { body }))).data,
    onSuccess: refresh,
    onError: showError,
  });
}

export function useDeleteProduct() {
  const refresh = useRefresh(["admin", "products"]);
  return useMutation<unknown, ApiError, number>({
    mutationFn: (productId) => unwrap(api.DELETE("/admin/products/{productId}", { params: { path: { productId } } })),
    onSuccess: refresh,
    onError: showError,
  });
}

/* Danh mục, thương hiệu */

export const useAdminCategories = () =>
  useQuery<AdminCategory[], ApiError>({
    queryKey: ["admin", "categories"],
    queryFn: async () => (await unwrap(api.GET("/admin/categories"))).data,
  });

export const saveCategory = (body: CategoryInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/categories/{id}", { params: { path: { id } }, body }) : api.POST("/admin/categories", { body }));

export function useDeleteCategory() {
  const refresh = useRefresh(["admin", "categories"]);
  return useMutation<unknown, ApiError, number>({
    mutationFn: (id) => unwrap(api.DELETE("/admin/categories/{id}", { params: { path: { id } } })),
    onSuccess: refresh,
    onError: showError,
  });
}

export const useAdminBrands = () =>
  useQuery<AdminBrand[], ApiError>({
    queryKey: ["admin", "brands"],
    queryFn: async () => (await unwrap(api.GET("/admin/brands"))).data,
  });

export const saveBrand = (body: BrandInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/brands/{id}", { params: { path: { id } }, body }) : api.POST("/admin/brands", { body }));

export function useDeleteBrand() {
  const refresh = useRefresh(["admin", "brands"]);
  return useMutation<unknown, ApiError, number>({
    mutationFn: (id) => unwrap(api.DELETE("/admin/brands/{id}", { params: { path: { id } } })),
    onSuccess: refresh,
    onError: showError,
  });
}

/* Danh sách để chọn trong form sản phẩm */

export const useSpecDefinitions = () =>
  useQuery<SpecDef[], ApiError>({
    queryKey: ["admin", "specs"],
    queryFn: async () => (await unwrap(api.GET("/admin/spec-definitions"))).data,
  });

/** Các thông số mà danh mục này cần, để form hiện sẵn ô. */
export const categorySpecsQuery = (id: number | undefined) =>
  queryOptions<SpecDef[], ApiError>({
    queryKey: ["admin", "category-specs", id],
    queryFn: async () => (id ? (await unwrap(api.GET("/admin/categories/{id}/specs", { params: { path: { id } } }))).data : []),
  });

/** Thay toàn bộ danh sách cũ. */
export const saveCategorySpecs = async (id: number, specs: CategorySpecInput[]): Promise<SpecDef[]> =>
  (await unwrap(api.PUT("/admin/categories/{id}/specs", { params: { path: { id } }, body: { specs } }))).data;

export const useTaxClasses = () =>
  useQuery<TaxClass[], ApiError>({
    queryKey: ["admin", "tax-classes"],
    queryFn: async () => (await unwrap(api.GET("/admin/tax-classes"))).data,
  });

export const useCustomerGroups = () =>
  useQuery<CustomerGroup[], ApiError>({
    queryKey: ["admin", "customer-groups"],
    queryFn: async () => (await unwrap(api.GET("/admin/customer-groups"))).data,
  });

/** @param enabled chỉ người có quyền `inventory.read` mới xem được kho */
export const useWarehouses = (enabled: boolean) =>
  useQuery<Warehouse[], ApiError>({
    queryKey: ["admin", "warehouses"],
    queryFn: async () => (await unwrap(api.GET("/admin/warehouses"))).data,
    enabled,
  });

export function useRefresh(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey });
}

const showError = (error: ApiError) => void toast.error(error.message);
