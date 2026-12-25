"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import type { LoginResult } from "@/lib/api-types";
import { withReturnTo } from "@/lib/return-to";

/** Mọi cách đăng nhập đều trả LoginResult, nên việc đi đâu tiếp chỉ viết ở một chỗ, giống LoginService.enter của backend. */
export function useAfterLogin(returnTo: string) {
  const router = useRouter();
  const queryClient = useQueryClient();
  return (result: LoginResult) => {
    if (result.status === "MFA_REQUIRED") return router.push(withReturnTo("/dang-nhap/xac-thuc", returnTo));
    if (result.status === "PROFILE_REQUIRED") return router.push(withReturnTo("/dang-nhap/hoan-tat", returnTo));
    // Dữ liệu tải lúc chưa đăng nhập (giỏ, giá) có thể khác với dữ liệu của tài khoản này
    queryClient.clear();
    router.replace(returnTo);
    router.refresh(); // Đầu trang dựng ở server, phải dựng lại mới thấy cookie vừa có
  };
}
