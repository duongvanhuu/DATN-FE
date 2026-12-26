"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CursorMeta, PointAccount, PublicCoupon } from "@/lib/api-types";

/** Mã ai cũng dùng được ngay lúc này, sắp hết hạn đứng trước. */
export const usePublicCoupons = () =>
  useQuery<PublicCoupon[], ApiError>({
    queryKey: ["coupons"],
    queryFn: async () => (await unwrap(api.GET("/coupons"))).data,
    staleTime: 5 * 60_000,
  });

/** Số dư và sổ điểm của tài khoản đang đăng nhập, mới nhất trước. Số dư đổi khi đặt đơn, đơn hoàn thành, nên mở trang là hỏi lại. */
export const usePoints = () =>
  useInfiniteQuery<{ data: PointAccount; meta: CursorMeta }, ApiError, PointAccount, readonly unknown[], string | undefined>({
    queryKey: ["points"],
    queryFn: ({ pageParam }) => unwrap(api.GET("/me/points", { params: { query: { cursor: pageParam } } })),
    initialPageParam: undefined,
    getNextPageParam: (last) => last.meta.nextCursor ?? undefined,
    select: ({ pages }) => ({ ...pages[0].data, entries: pages.flatMap((page) => page.data.entries) }),
    staleTime: 0,
  });
