"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError, PasswordField, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { PasswordResetRequest } from "@/lib/api-types";
import { applyApiError } from "@/lib/form-errors";
import { withReturnTo } from "@/lib/return-to";

import { passwordResetSchema } from "../schemas";
import { CodeField } from "./code-field";

export function ResetPasswordForm({ returnTo }: { returnTo: string }) {
  const [formError, setFormError] = useState<string | null>(null);
  const router = useRouter();
  const { register, handleSubmit, setError, trigger, getValues, formState } = useForm<PasswordResetRequest>({ resolver: zodResolver(passwordResetSchema) });
  const { errors, isSubmitting } = formState;

  const onSubmit = handleSubmit(async (body) => {
    setFormError(null);
    try {
      await unwrap(api.POST("/auth/password-resets", { body }));
      toast.success("Đã đổi mật khẩu. Mọi thiết bị đang đăng nhập đều đã bị đăng xuất.");
      router.push(withReturnTo("/dang-nhap", returnTo));
    } catch (error) {
      setFormError(applyApiError(error, setError));
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormError>{formError}</FormError>
      <TextField label="Email" type="email" autoComplete="email" required error={errors.email?.message} {...register("email")} />
      <CodeField
        purpose="RESET_PASSWORD"
        getEmail={async () => ((await trigger("email", { shouldFocus: true })) ? getValues("email") : null)}
        hint="Email phải là email đã đăng ký thì mới nhận được mã."
        error={errors.verificationCode?.message}
        {...register("verificationCode")}
      />
      <PasswordField label="Mật khẩu mới" autoComplete="new-password" hint="Ít nhất 8 ký tự." required error={errors.newPassword?.message} {...register("newPassword")} />
      <Button type="submit" size="lg" disabled={isSubmitting}>
        Đổi mật khẩu
      </Button>
    </form>
  );
}
