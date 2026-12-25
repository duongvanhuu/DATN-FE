"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { Button, buttonVariants } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { OauthProfile } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { oauthProfileSchema } from "../schemas";
import { useAfterLogin } from "../use-after-login";
import { CodeField } from "./code-field";
import { ConsentField, useSignupPolicies } from "./consent-field";

/** Lần đầu vào bằng Google, Facebook: điền sẵn những gì lấy được, khách bổ sung phần còn thiếu. */
export function OauthProfileLoader({ returnTo }: { returnTo: string }) {
  const profile = useQuery<OauthProfile, ApiError>({
    queryKey: ["oauth-profile"],
    queryFn: async () => (await unwrap(api.GET("/auth/oauth-profile"))).data,
    retry: false,
    staleTime: Infinity, // Tải lại giữa chừng sẽ xoá những gì khách đang gõ
  });
  if (profile.error) {
    return (
      <div className="flex flex-col gap-4">
        <FormError>{profile.error.message}</FormError>
        <Link href="/dang-nhap" className={buttonVariants({ size: "lg" })}>
          Đăng nhập lại
        </Link>
      </div>
    );
  }
  return profile.data ? <OauthProfileForm profile={profile.data} returnTo={returnTo} /> : <div className="h-72 animate-pulse rounded-md bg-muted" />;
}

function OauthProfileForm({ profile, returnTo }: { profile: OauthProfile; returnTo: string }) {
  const { register, handleSubmit, setError, trigger, getValues, formState } = useForm<z.input<typeof oauthProfileSchema>, unknown, z.output<typeof oauthProfileSchema>>({
    resolver: zodResolver(oauthProfileSchema),
    defaultValues: { fullName: profile.fullName ?? "", email: profile.email ?? "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const policies = useSignupPolicies();
  const afterLogin = useAfterLogin(returnTo);

  const onSubmit = handleSubmit(({ fullName, email, verificationCode }) =>
    submit(
      async () => {
        const acceptedPolicyIds = policies.data ?? [];
        afterLogin((await unwrap(api.POST("/auth/oauth-profile", { body: { fullName, email, verificationCode, acceptedPolicyIds } }))).data);
      },
      (error) => {
        if (error.code === "POLICY_OUTDATED") void policies.refetch();
      },
    ),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormError>{formError ?? policies.error?.message}</FormError>
      <TextField label="Họ tên" autoComplete="name" required error={errors.fullName?.message} {...register("fullName")} />
      <TextField label="Email" type="email" autoComplete="email" required readOnly={profile.emailVerified} error={errors.email?.message} {...register("email")} />
      {!profile.emailVerified && (
        <CodeField
          purpose="VERIFY_EMAIL"
          getEmail={async () => ((await trigger("email", { shouldFocus: true })) ? getValues("email") : null)}
          error={errors.verificationCode?.message}
          {...register("verificationCode")}
        />
      )}
      <ConsentField error={errors.accepted?.message} {...register("accepted")} />
      <Button type="submit" size="lg" disabled={isSubmitting || !policies.data}>
        Hoàn tất
      </Button>
    </form>
  );
}
