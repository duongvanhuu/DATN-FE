"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormError, PasswordField, TextField } from "@/components/ui/text-field";
import { api, ApiError, unwrap } from "@/lib/api-client";
import { applyApiError } from "@/lib/form-errors";

import { registerSchema } from "../schemas";
import { useAfterLogin } from "../use-after-login";
import { CodeField } from "./code-field";
import { ConsentField, useSignupPolicies } from "./consent-field";

export function RegisterForm({ returnTo }: { returnTo: string }) {
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, setError, trigger, getValues, formState } = useForm<z.input<typeof registerSchema>, unknown, z.output<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
  });
  const { errors, isSubmitting } = formState;
  const policies = useSignupPolicies();
  const afterLogin = useAfterLogin(returnTo);

  const onSubmit = handleSubmit(async ({ fullName, email, verificationCode, password }) => {
    setFormError(null);
    try {
      const acceptedPolicyIds = policies.data ?? [];
      afterLogin((await unwrap(api.POST("/auth/register", { body: { fullName, email, verificationCode, password, acceptedPolicyIds } }))).data);
    } catch (error) {
      if (error instanceof ApiError && error.code === "POLICY_OUTDATED") void policies.refetch();
      setFormError(applyApiError(error, setError));
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormError>{formError ?? policies.error?.message}</FormError>
      <TextField label="Họ tên" autoComplete="name" required error={errors.fullName?.message} {...register("fullName")} />
      <TextField label="Email" type="email" autoComplete="email" required error={errors.email?.message} {...register("email")} />
      <CodeField
        purpose="REGISTER"
        getEmail={async () => ((await trigger("email", { shouldFocus: true })) ? getValues("email") : null)}
        hint="Bấm Gửi mã, rồi mở email lấy mã 6 số."
        error={errors.verificationCode?.message}
        {...register("verificationCode")}
      />
      <PasswordField label="Mật khẩu" autoComplete="new-password" hint="Ít nhất 8 ký tự." required error={errors.password?.message} {...register("password")} />
      <ConsentField error={errors.accepted?.message} {...register("accepted")} />
      <Button type="submit" size="lg" disabled={isSubmitting || !policies.data}>
        {isSubmitting ? "Đang tạo tài khoản" : "Tạo tài khoản"}
      </Button>
    </form>
  );
}
