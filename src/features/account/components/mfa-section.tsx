"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError, PasswordField, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { Me, MfaConfirmRequest, MfaDisableRequest, MfaSetup, MfaSetupRequest } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { meQuery } from "../hooks";
import { mfaConfirmSchema, mfaDisableSchema, mfaStartSchema } from "../schemas";
import { Section } from "./section";

/** Bật: nhập mật khẩu, quét mã QR, nhập mã trong ứng dụng, cất mã dự phòng. Tắt: nhập mật khẩu và một mã. */
type Step = { name: "closed" | "password" | "disable" } | { name: "scan"; setup: MfaSetup } | { name: "recovery"; codes: string[] };

const CLOSED: Step = { name: "closed" };

export function MfaSection({ me }: { me: Me }) {
  const queryClient = useQueryClient();
  const [step, setStep] = useState<Step>(CLOSED);
  const close = () => setStep(CLOSED);
  const reloadMe = () => queryClient.invalidateQueries({ queryKey: meQuery.queryKey });

  const isBusy = step.name !== "closed";
  return (
    <Section
      title="Xác thực 2 bước"
      description={me.mfaEnabled ? "Đang bật. Mỗi lần đăng nhập phải nhập thêm mã trong ứng dụng trên điện thoại." : "Đang tắt. Bật lên thì lộ mật khẩu cũng chưa vào được tài khoản."}
      action={
        step.name !== "recovery" && (
          <Button variant={isBusy || me.mfaEnabled ? "plain" : "outline"} onClick={() => setStep(isBusy ? CLOSED : { name: me.mfaEnabled ? "disable" : "password" })}>
            {isBusy ? "Thôi" : me.mfaEnabled ? "Tắt" : "Bật"}
          </Button>
        )
      }
    >
      {step.name === "password" && <StartForm onStarted={(setup) => setStep({ name: "scan", setup })} />}
      {step.name === "scan" && (
        <ScanForm
          setup={step.setup}
          onConfirmed={(codes) => {
            setStep({ name: "recovery", codes });
            void reloadMe();
          }}
        />
      )}
      {step.name === "recovery" && <RecoveryCodes codes={step.codes} onDone={close} />}
      {step.name === "disable" && (
        <DisableForm
          onDisabled={() => {
            close();
            void reloadMe();
          }}
        />
      )}
    </Section>
  );
}

function StartForm({ onStarted }: { onStarted: (setup: MfaSetup) => void }) {
  const { register, handleSubmit, setError, formState } = useForm<MfaSetupRequest>({ resolver: zodResolver(mfaStartSchema) });
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((body) => submit(async () => onStarted((await unwrap(api.POST("/me/mfa", { body }))).data)));
  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <FormError>{formError}</FormError>
      <PasswordField label="Mật khẩu hiện tại" autoComplete="current-password" required error={formState.errors.currentPassword?.message} {...register("currentPassword")} />
      <Button type="submit" className="self-start" disabled={formState.isSubmitting}>
        Tiếp tục
      </Button>
    </form>
  );
}

function ScanForm({ setup, onConfirmed }: { setup: MfaSetup; onConfirmed: (recoveryCodes: string[]) => void }) {
  const { register, handleSubmit, setError, formState } = useForm<MfaConfirmRequest>({ resolver: zodResolver(mfaConfirmSchema) });
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((body) => submit(async () => onConfirmed((await unwrap(api.POST("/me/mfa/confirmation", { body }))).data.recoveryCodes)));
  return (
    <div className="flex flex-col gap-5 sm:flex-row">
      {/* Mã QR vẽ ngay trong trình duyệt: gửi đường dẫn này cho dịch vụ tạo QR là lộ khoá 2FA */}
      <QRCodeSVG value={setup.otpauthUri} size={176} marginSize={2} title="Mã QR để quét bằng ứng dụng xác thực" className="shrink-0 rounded-md border" />
      <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-1 flex-col gap-4">
        <FormError>{formError}</FormError>
        <p>
          Mở Google Authenticator hoặc ứng dụng tương tự, quét mã bên cạnh. Không quét được thì gõ tay khoá này: <code className="font-mono text-[13px] font-medium break-all">{setup.secret.match(/.{1,4}/g)?.join(" ")}</code>
        </p>
        <TextField
          label="Mã trong ứng dụng"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          error={formState.errors.code?.message}
          {...register("code")}
        />
        <Button type="submit" className="self-start" disabled={formState.isSubmitting}>
          Bật xác thực 2 bước
        </Button>
      </form>
    </div>
  );
}

function RecoveryCodes({ codes, onDone }: { codes: string[]; onDone: () => void }) {
  const copy = () => {
    navigator.clipboard.writeText(codes.join("\n")).then(
      () => toast.success("Đã chép 10 mã"),
      () => toast.error("Trình duyệt không cho chép, hãy ghi lại bằng tay"),
    );
  };
  return (
    <div className="max-w-md rounded-md border border-highlight bg-[#fffaf0] p-4">
      <p className="font-medium">Cất 10 mã dự phòng này ngay, chúng chỉ hiện một lần.</p>
      <p className="mt-1 text-muted-foreground">Mất điện thoại thì dùng một mã để đăng nhập. Mỗi mã dùng được một lần.</p>
      <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[15px]">
        {codes.map((code) => (
          <li key={code}>{code}</li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <Button variant="outline" onClick={copy}>
          Chép tất cả
        </Button>
        <Button onClick={onDone}>Tôi đã cất mã</Button>
      </div>
    </div>
  );
}

function DisableForm({ onDisabled }: { onDisabled: () => void }) {
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<MfaDisableRequest>({
    resolver: zodResolver(mfaDisableSchema),
    defaultValues: { currentPassword: "", method: "TOTP", code: "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const isTotp = useWatch({ control, name: "method" }) === "TOTP";
  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      await unwrap(api.POST("/me/mfa/deletion", { body }));
      toast.success("Đã tắt xác thực 2 bước");
      onDisabled();
    }),
  );
  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <FormError>{formError}</FormError>
      <PasswordField label="Mật khẩu hiện tại" autoComplete="current-password" required error={errors.currentPassword?.message} {...register("currentPassword")} />
      <TextField label={isTotp ? "Mã trong ứng dụng" : "Mã dự phòng"} autoComplete="one-time-code" required error={errors.code?.message} {...register("code")} />
      <button type="button" onClick={() => setValue("method", isTotp ? "RECOVERY_CODE" : "TOTP")} className="self-start text-[13px] text-link hover:underline">
        {isTotp ? "Dùng mã dự phòng" : "Dùng mã trong ứng dụng"}
      </button>
      <Button type="submit" variant="buy" className="self-start" disabled={isSubmitting}>
        Tắt xác thực 2 bước
      </Button>
    </form>
  );
}
