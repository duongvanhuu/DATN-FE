"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormError, PasswordField, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { LoginRequest } from "@/lib/api-types";
import { applyApiError } from "@/lib/form-errors";
import { withReturnTo } from "@/lib/return-to";

import { loginSchema } from "../schemas";
import { useAfterLogin } from "../use-after-login";

/** Lỗi Google, Facebook trả về qua địa chỉ: /dang-nhap?error=OAUTH_FAILED */
const OAUTH_ERRORS: Record<string, string> = {
  OAUTH_FAILED: "Chưa đăng nhập được bằng Google hoặc Facebook. Thử lại, hoặc dùng email và mật khẩu.",
  OAUTH_CANCELLED: "Bạn đã huỷ đăng nhập.",
  OAUTH_NOT_ALLOWED: "Tài khoản nhân viên phải đăng nhập bằng mật khẩu.",
  ACCOUNT_LOCKED: "Tài khoản đang bị khoá.",
};

export function LoginForm({ returnTo, oauthError }: { returnTo: string; oauthError?: string }) {
  const [formError, setFormError] = useState<string | null>(oauthError ? (OAUTH_ERRORS[oauthError] ?? null) : null);
  const { register, handleSubmit, setError, formState } = useForm<LoginRequest>({ resolver: zodResolver(loginSchema) });
  const { errors, isSubmitting } = formState;
  const afterLogin = useAfterLogin(returnTo);

  const onSubmit = handleSubmit(async (body) => {
    setFormError(null);
    try {
      afterLogin((await unwrap(api.POST("/auth/login", { body }))).data);
    } catch (error) {
      setFormError(applyApiError(error, setError));
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormError>{formError}</FormError>
      <TextField label="Email" type="email" autoComplete="email" required error={errors.email?.message} {...register("email")} />
      <PasswordField label="Mật khẩu" autoComplete="current-password" required error={errors.password?.message} {...register("password")} />
      <Link href={withReturnTo("/quen-mat-khau", returnTo)} className="-mt-2 self-end text-[13px] text-link hover:underline">
        Quên mật khẩu
      </Link>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Đang kiểm tra" : "Đăng nhập"}
      </Button>
    </form>
  );
}
