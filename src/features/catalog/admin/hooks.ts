"use client";

import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
  BundlePart,
  CategoryInput,
  CategorySpecInput,
  ImageMatch,
  ImportJob,
  ImportRow,
  PageMeta,
  paths,
  ProductRelation,
  SpecDef,
  SpecDefInput,
  TaxClass,
  TaxRate,
} from "@/lib/api-types";
import { toFormData } from "@/lib/files";
import { useAfterSave } from "@/lib/use-after-save";

import { isRunning } from "./import-job";

export type ProductQuery = NonNullable<paths["/admin/products"]["get"]["parameters"]["query"]>;

/* Sản phẩm */

/** @param enabled ô tìm chưa gõ gì thì khỏi hỏi */
export const useAdminProducts = (query: ProductQuery, enabled = true) =>
  useQuery<{ data: AdminProductRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "products", query],
    queryFn: () => unwrap(api.GET("/admin/products", { params: { query } })),
    placeholderData: keepPreviousData,
    enabled,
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

/**
 * Nhãn, hàng liên quan, bộ kit có API riêng và không làm `version` tăng. Chỉ ghi đúng phần vừa lưu vào bản đang mở:
 * tải lại cả sản phẩm thì `version` nhảy theo người khác, mà form bên trên có thể đang sửa dở.
 */
function useSaveProductPart<T>(productId: number, save: (value: T) => Promise<Partial<AdminProduct>>) {
  const queryClient = useQueryClient();
  const refresh = useAfterSave(["admin", "products"]);
  return useMutation<Partial<AdminProduct>, ApiError, T>({
    // Mỗi lần gửi cả danh sách, nên phải gửi lần lượt: lần trước tới sau thì đè mất lần sau
    scope: { id: `product-part-${productId}` },
    mutationFn: save,
    onSuccess: (part) => {
      queryClient.setQueryData<AdminProduct>(["admin", "product", productId], (product) => product && { ...product, ...part });
      void refresh();
    },
    onError: showError,
  });
}

const partOf = (productId: number) => ({ params: { path: { productId } } });

export const useSaveTags = (productId: number) =>
  useSaveProductPart<string[]>(productId, async (tags) => ({ tags: (await unwrap(api.PUT("/admin/products/{productId}/tags", { ...partOf(productId), body: { tags } }))).data }));

export const useSaveRelations = (productId: number) =>
  useSaveProductPart<ProductRelation[]>(productId, async (relations) => ({
    relations: (await unwrap(api.PUT("/admin/products/{productId}/relations", { ...partOf(productId), body: { relations } }))).data,
  }));

/** Danh sách rỗng thì sản phẩm về lại hàng thường. Lỗi hiện ngay ở mục bộ kit, vì phải chỉ ra món nào sai. */
export function useSaveBundleItems(productId: number) {
  const queryClient = useQueryClient();
  const refresh = useAfterSave(["admin", "products"]);
  return useMutation<BundlePart[], ApiError, BundlePart[]>({
    mutationFn: async (parts) => {
      const items = parts.map(({ bundleVariantId, componentVariantId, quantity }) => ({ bundleVariantId, componentVariantId, quantity }));
      return (await unwrap(api.PUT("/admin/products/{productId}/bundle-items", { ...partOf(productId), body: { items } }))).data;
    },
    onSuccess: (bundleItems) => {
      const productType = bundleItems.length > 0 ? "BUNDLE" : "STANDARD";
      queryClient.setQueryData<AdminProduct>(["admin", "product", productId], (product) => product && { ...product, bundleItems, productType });
      toast.success(bundleItems.length > 0 ? "Đã lưu bộ kit" : "Đã chuyển về hàng thường");
      void refresh();
    },
  });
}

export function useBulkPatchProducts() {
  const refresh = useAfterSave(["admin", "products"]);
  return useMutation<BulkResult, ApiError, BulkProductPatch>({
    mutationFn: async (body) => (await unwrap(api.PATCH("/admin/products", { body }))).data,
    onSuccess: refresh,
    onError: showError,
  });
}

export function useDeleteProduct() {
  const refresh = useAfterSave(["admin", "products"]);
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
  const refresh = useAfterSave(["admin", "categories"]);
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
  const refresh = useAfterSave(["admin", "brands"]);
  return useMutation<unknown, ApiError, number>({
    mutationFn: (id) => unwrap(api.DELETE("/admin/brands/{id}", { params: { path: { id } } })),
    onSuccess: refresh,
    onError: showError,
  });
}

/* Danh sách để chọn trong form sản phẩm */

export const specsKey = ["admin", "specs"];

export const useSpecDefinitions = () =>
  useQuery<SpecDef[], ApiError>({
    queryKey: specsKey,
    queryFn: async () => (await unwrap(api.GET("/admin/spec-definitions"))).data,
  });

export const saveSpecDefinition = (body: SpecDefInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/spec-definitions/{id}", { params: { path: { id } }, body }) : api.POST("/admin/spec-definitions", { body }));

/** Các thông số mà danh mục này cần, để form hiện sẵn ô. */
export const categorySpecsQuery = (id: number | undefined) =>
  queryOptions<SpecDef[], ApiError>({
    queryKey: [...specsKey, "category", id],
    queryFn: async () => (id ? (await unwrap(api.GET("/admin/categories/{id}/specs", { params: { path: { id } } }))).data : []),
  });

/** Thay toàn bộ danh sách cũ. */
export const saveCategorySpecs = async (id: number, specs: CategorySpecInput[]): Promise<SpecDef[]> =>
  (await unwrap(api.PUT("/admin/categories/{id}/specs", { params: { path: { id } }, body: { specs } }))).data;

export const taxClassesKey = ["admin", "tax-classes"];

export const useTaxClasses = () =>
  useQuery<TaxClass[], ApiError>({
    queryKey: taxClassesKey,
    queryFn: async () => (await unwrap(api.GET("/admin/tax-classes"))).data,
  });

export const addTaxRate = (id: number, body: TaxRate) => unwrap(api.POST("/admin/tax-classes/{id}/rates", { params: { path: { id } }, body }));

const showError = (error: ApiError) => void toast.error(error.message);

/* Nhập Excel */

const importsKey = ["admin", "imports"];

export const useImports = (page: number) =>
  useQuery<{ data: ImportJob[]; meta: PageMeta }, ApiError>({
    queryKey: [...importsKey, "list", page],
    queryFn: () => unwrap(api.GET("/admin/imports", { params: { query: { page, size: 20 } } })),
    placeholderData: keepPreviousData,
    // Danh sách có việc đang chạy thì trạng thái đổi liên tục
    refetchInterval: ({ state }) => (state.data?.data.some(isRunning) ? 3000 : false),
  });

export const useImport = (importId: number) =>
  useQuery<ImportJob, ApiError>({
    queryKey: [...importsKey, importId],
    queryFn: async () => (await unwrap(api.GET("/admin/imports/{importId}", { params: { path: { importId } } }))).data,
    refetchInterval: ({ state }) => (state.data && isRunning(state.data) ? 1000 : false),
  });

export const useImportRows = (importId: number, status: ImportRow["status"] | undefined, page: number) =>
  useQuery<{ data: ImportRow[]; meta: PageMeta }, ApiError>({
    queryKey: [...importsKey, importId, "rows", status, page],
    queryFn: () => unwrap(api.GET("/admin/imports/{importId}/rows", { params: { path: { importId }, query: { status, page, size: 50 } } })),
    placeholderData: keepPreviousData,
  });

export const uploadImport = async (body: { file: File; mode: ImportJob["mode"]; warehouseId?: number }): Promise<ImportJob> =>
  (await unwrap(api.POST("/admin/imports", { body: { ...body, type: "PRODUCT" }, bodySerializer: toFormData }))).data;

/** Bắt đầu nhập, hoặc huỷ khi còn chưa nhập. Lỗi 409 là người khác vừa bấm trước, nên tải lại trạng thái. */
export function useImportAction(importId: number) {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, "confirm" | "cancel">({
    mutationFn: (action) => {
      const params = { params: { path: { importId } } };
      return action === "confirm" ? unwrap(api.POST("/admin/imports/{importId}/confirmation", params)) : unwrap(api.DELETE("/admin/imports/{importId}", params));
    },
    onError: showError,
    onSettled: () => queryClient.invalidateQueries({ queryKey: importsKey }),
  });
}

/* Gắn ảnh hàng loạt */

/** Tên file nào khớp SKU nào, theo đúng thứ tự gửi. Chưa tải ảnh nào lên. */
export const matchImages = async (names: string[]): Promise<ImageMatch[]> => (await unwrap(api.POST("/admin/product-images/bulk/preview", { body: { names } }))).data;

export const attachImages = async (files: File[]): Promise<BulkResult> => (await unwrap(api.POST("/admin/product-images/bulk", { body: { files }, bodySerializer: toFormData }))).data;
