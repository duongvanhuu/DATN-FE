"use client";

import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Address, CompanyInput, Me, Province, Session, Ward } from "@/lib/api-types";
import { nullIfNotFound } from "@/lib/not-found";
import { withReturnTo } from "@/lib/return-to";
import { useSharedQuery } from "@/lib/use-shared-query";

const HOUR = 60 * 60_000;

export const meQuery = queryOptions<Me, ApiError>({
  queryKey: ["me"],
  queryFn: async () => (await unwrap(api.GET("/me"))).data,
  staleTime: 5 * 60_000,
  retry: false,
});

export const useMe = (enabled = true) => useSharedQuery({ ...meQuery, enabled });

/** Quyền của nhân viên, để ẩn nút họ không dùng được. Backend vẫn kiểm tra lại. */
export const useCan = (permission: string) => useMe().data?.permissions.includes(permission) ?? false;

const tellSignedOut = () => toast.info("Thiết bị này đã bị đăng xuất từ nơi khác. Đăng nhập lại để tiếp tục.");

/** Cho trang khách vãng lai cũng vào được, như đặt hàng: đang làm dở thì phiên bị đóng từ máy khác. Đăng nhập xong quay lại đúng trang này. */
export function useSignInAgain() {
  const router = useRouter();
  const pathname = usePathname();
  return useCallback(() => {
    tellSignedOut();
    router.push(withReturnTo("/dang-nhap", pathname));
  }, [router, pathname]);
}

/** Cho trang bắt buộc đăng nhập. Server đã chặn khách không có cookie; chỗ này lo phiên bị thu hồi từ máy khác. */
export function useRequiredMe() {
  const router = useRouter();
  const pathname = usePathname();
  const me = useMe();
  const signedOutCode = me.error?.status === 401 ? me.error.code : null;
  useEffect(() => {
    if (!signedOutCode) return;
    if (signedOutCode === "SESSION_REVOKED") tellSignedOut();
    router.replace(withReturnTo("/dang-nhap", pathname));
  }, [signedOutCode, router, pathname]);
  // Sắp chuyển trang thì không báo lỗi nữa
  return { me: me.data, error: signedOutCode ? null : me.error };
}

export function useLogout() {
  return useMutation<unknown, ApiError>({
    mutationFn: () => unwrap(api.POST("/auth/logout")),
    // Tải lại cả trang: máy dùng chung thì giỏ hàng, hồ sơ của người trước phải ra khỏi bộ nhớ.
    // Đang ở trang cần đăng nhập thì server tự đưa về trang đăng nhập.
    onSuccess: () => window.location.reload(),
  });
}

/* Sổ địa chỉ */

/** @param enabled biết chắc đã đăng nhập thì mới tải */
export const useAddresses = (enabled: boolean) =>
  useQuery<Address[], ApiError>({
    queryKey: ["addresses"],
    queryFn: async () => (await unwrap(api.GET("/me/addresses"))).data,
    enabled,
  });

export function useDeleteAddress() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, number>({
    mutationFn: (addressId) => unwrap(api.DELETE("/me/addresses/{addressId}", { params: { path: { addressId } } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["addresses"] }),
    onError: (error) => toast.error(error.message),
  });
}

export const useProvinces = () =>
  useQuery<Province[], ApiError>({
    queryKey: ["provinces"],
    queryFn: async () => (await unwrap(api.GET("/locations/provinces"))).data,
    staleTime: HOUR,
  });

export const useWards = (provinceId: number) =>
  useQuery<Ward[], ApiError>({
    queryKey: ["wards", provinceId],
    queryFn: async () => (await unwrap(api.GET("/locations/provinces/{provinceId}/wards", { params: { path: { provinceId } } }))).data,
    enabled: provinceId > 0,
    staleTime: HOUR,
  });

/* Thông tin xuất hoá đơn */

export const companyKey = ["company"];

/** Chưa lưu lần nào thì là null. @param enabled biết chắc đã đăng nhập thì mới tải */
export const useCompany = (enabled = true) =>
  useQuery<CompanyInput | null, ApiError>({
    queryKey: companyKey,
    queryFn: () => nullIfNotFound(async () => (await unwrap(api.GET("/me/company"))).data),
    enabled,
  });

/* Thiết bị đang đăng nhập */

export const useSessions = () =>
  useQuery<Session[], ApiError>({
    queryKey: ["sessions"],
    queryFn: async () => (await unwrap(api.GET("/me/sessions"))).data,
  });

/** @param sessionId bỏ trống là đăng xuất mọi thiết bị khác, giữ lại máy đang dùng */
export function useRevokeSession() {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, string | undefined>({
    mutationFn: async (sessionId) =>
      sessionId ? unwrap(api.DELETE("/me/sessions/{sessionId}", { params: { path: { sessionId } } })) : unwrap(api.DELETE("/me/sessions")),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
    onError: (error) => toast.error(error.message),
  });
}
