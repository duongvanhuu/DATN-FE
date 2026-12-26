"use client";

import { useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { PublicCoupon } from "@/lib/api-types";

/** Mã ai cũng dùng được ngay lúc này, sắp hết hạn đứng trước. */
export const usePublicCoupons = () =>
  useQuery<PublicCoupon[], ApiError>({
    queryKey: ["coupons"],
    queryFn: async () => (await unwrap(api.GET("/coupons"))).data,
    staleTime: 5 * 60_000,
  });
