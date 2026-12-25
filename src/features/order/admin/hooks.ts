"use client";

import { useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { ShippingRate } from "@/lib/api-types";

export const shippingRatesKey = ["admin", "shipping-rates"];

export const useShippingRates = () =>
  useQuery<ShippingRate[], ApiError>({
    queryKey: shippingRatesKey,
    queryFn: async () => (await unwrap(api.GET("/admin/shipping-rates"))).data,
    // Đang sửa dở mà bảng tự tải lại thì mất phần vừa gõ
    refetchOnWindowFocus: false,
  });

/** Gửi cả bảng, backend thay toàn bộ. */
export const saveShippingRates = async (rates: ShippingRate[]): Promise<ShippingRate[]> => (await unwrap(api.PUT("/admin/shipping-rates", { body: { rates } }))).data;
