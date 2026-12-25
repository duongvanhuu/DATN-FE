"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { MfaVerificationRequest } from "@/lib/api-types";
import { withReturnTo } from "@/lib/return-to";
import { useApiSubmit } from "@/lib/use-api-submit";

import { mfaCodeSchema } from "../schemas";
import { useAfterLogin } from "../use-after-login";

/** Bước hai khi đăng nhập. Backend nhớ bước một bằng cookie auth_step trong 10 phút. */
export function MfaForm({ returnTo }: { returnTo: string }) {
  const router = useRouter();
  const { register, handleSubmit, setError, reset, control, formState } = useForm<MfaVerificationRequest>({
    resolver: zodResolver(mfaCodeSchema),
    defaultValues: { method: "TOTP", code: "" },
  });
  const isTotp = useWatch({ control, name: "method" }) === "TOTP";
  const { formError, submit } = useApiSubmit(setError);
  const afterLogin = useAfterLogin(returnTo);

  const onSubmit = handleSubmit((body) =>
    submit(
      async () => afterLogin((await unwrap(api.POST("/auth/mfa/verification", { body }))).data),
      (error) => {
        if (error.code !== "AUTH_STEP_EXPIRED") return;
        toast.error(error.message);
        router.replace(withReturnTo("/dang-nhap", returnTo));
      },
    ),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormError>{formError}</FormError>
      {isTotp ? (
        <TextField
          key="totp"
          label="Mã trong ứng dụng xác thực"
          hint="Mở Google Authenticator hoặc ứng dụng bạn đã quét mã QR."
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          autoFocus
          required
          error={formState.errors.code?.message}
          {...register("code")}
        />
      ) : (
        <TextField key="recovery" label="Mã dự phòng" hint="Mỗi mã chỉ dùng được một lần." autoComplete="off" autoFocus required error={formState.errors.code?.message} {...register("code")} />
      )}
      <Button type="submit" size="lg" disabled={formState.isSubmitting}>
        Xác nhận
      </Button>
      <button type="button" onClick={() => reset({ method: isTotp ? "RECOVERY_CODE" : "TOTP", code: "" })} className="text-[13px] text-link hover:underline">
        {isTotp ? "Mất điện thoại, dùng mã dự phòng" : "Dùng mã trong ứng dụng"}
      </button>
    </form>
  );
}
