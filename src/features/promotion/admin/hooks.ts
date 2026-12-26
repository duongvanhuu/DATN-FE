"use client";

import { keepPreviousData, useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Coupon, CouponInput, PageMeta, paths, PointAdjustment } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { signedPoints } from "../point-rules";
import { toInput } from "./coupon-form-values";

const couponsKey = ["admin", "coupons"];

type CouponQuery = NonNullable<paths["/admin/coupons"]["get"]["parameters"]["query"]>;

export const useCoupons = (query: CouponQuery) =>
  useQuery<{ data: Coupon[]; meta: PageMeta }, ApiError>({
    queryKey: [...couponsKey, query],
    queryFn: () => unwrap(api.GET("/admin/coupons", { params: { query } })),
    placeholderData: keepPreviousData,
  });

/** `PUT` thay cả mã, nên phải gửi đủ mọi trường kể cả danh mục và sản phẩm. */
export const saveCoupon = async (body: CouponInput, id?: number): Promise<Coupon> =>
  (await unwrap(id ? api.PUT("/admin/coupons/{id}", { params: { path: { id } }, body }) : api.POST("/admin/coupons", { body }))).data;

export function useRefreshCoupons() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: couponsKey });
}

export function useToggleCoupon() {
  const refresh = useRefreshCoupons();
  return useMutation<Coupon, ApiError, Coupon>({
    mutationFn: (coupon) => saveCoupon({ ...toInput(coupon), isActive: !coupon.isActive }, coupon.id),
    onSuccess: ({ code, isActive }) => void toast.success(isActive ? `Đã bật mã ${code}` : `Đã tắt mã ${code}`),
    onError: (error) => void toast.error(error.message),
    onSettled: refresh,
  });
}

/** Mã giảm giá chỉ lưu số của sản phẩm, phải hỏi thêm tên để người sửa nhận ra. Sản phẩm đã xoá thì không có tên. */
export const useProductNames = (ids: number[]): Map<number, string> =>
  useQueries({
    queries: ids.map((productId) => ({
      queryKey: ["admin", "product-name", productId],
      queryFn: async () => (await unwrap(api.GET("/admin/products/{productId}", { params: { path: { productId } } }))).data.name,
      staleTime: Infinity,
    })),
    combine: (results) => new Map(results.flatMap(({ data }, i) => (data ? [[ids[i], data]] : []))),
  });

/** Trừ quá số đang có thì backend từ chối, không trừ phần nào. */
export function useAdjustPoints(id: number) {
  const queryClient = useQueryClient();
  return async (body: PointAdjustment) => {
    const { data } = await unwrap(api.POST("/admin/customers/{id}/point-adjustments", { params: { path: { id } }, body }));
    toast.success(`${signedPoints(data.points)} điểm, khách còn ${formatNumber(data.balanceAfter)}`);
    await queryClient.invalidateQueries({ queryKey: ["admin"] });
  };
}
