"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FormError, PasswordField } from "@/components/ui/text-field";
import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { Me, PasswordChangeRequest, Session } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { meQuery, useRequiredMe, useRevokeSession, useSessions } from "../hooks";
import { passwordChangeSchema } from "../schemas";
import { MfaSection } from "./mfa-section";
import { Section, SectionSkeleton } from "./section";

const PROVIDER_NAMES = { PASSWORD: "Mật khẩu", GOOGLE: "Google", FACEBOOK: "Facebook" };

export function SecurityPanel() {
  const { me, error } = useRequiredMe();
  if (!me) return error ? <FormError>{error.message}</FormError> : <SectionSkeleton />;
  return (
    <div className="flex flex-col gap-3">
      {me.hasPassword ? (
        <>
          <Section title="Mật khẩu" description="Đổi xong thì các thiết bị khác bị đăng xuất, thiết bị này vẫn giữ.">
            <PasswordForm />
          </Section>
          <MfaSection me={me} />
        </>
      ) : (
        <Section
          title="Mật khẩu"
          description="Tài khoản này đang đăng nhập bằng Google hoặc Facebook, chưa có mật khẩu. Đặt mật khẩu thì mới đổi được email và bật xác thực 2 bước."
          action={
            <Link href="/quen-mat-khau?returnTo=/tai-khoan/bao-mat" className="font-medium text-link hover:underline">
              Đặt mật khẩu
            </Link>
          }
        />
      )}
      {me.oauthProviders.length > 0 && <LinkedAccounts me={me} />}
      <SessionsSection />
    </div>
  );
}

function PasswordForm() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, setError, reset, formState } = useForm<PasswordChangeRequest>({ resolver: zodResolver(passwordChangeSchema) });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      await unwrap(api.PUT("/me/password", { body }));
      toast.success("Đã đổi mật khẩu");
      reset();
      await queryClient.invalidateQueries({ queryKey: ["sessions"] });
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <FormError>{formError}</FormError>
      <PasswordField label="Mật khẩu hiện tại" autoComplete="current-password" required error={errors.currentPassword?.message} {...register("currentPassword")} />
      <PasswordField label="Mật khẩu mới" autoComplete="new-password" hint="Ít nhất 8 ký tự." required error={errors.newPassword?.message} {...register("newPassword")} />
      <Button type="submit" className="self-start" disabled={isSubmitting}>
        Đổi mật khẩu
      </Button>
    </form>
  );
}

function LinkedAccounts({ me }: { me: Me }) {
  const queryClient = useQueryClient();
  const unlink = useMutation<unknown, ApiError, "google" | "facebook">({
    mutationFn: (provider) => unwrap(api.DELETE("/me/oauth-accounts/{provider}", { params: { path: { provider } } })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: meQuery.queryKey }),
    onError: (error) => toast.error(error.message),
  });
  return (
    <Section title="Tài khoản liên kết">
      <ul className="divide-y">
        {me.oauthProviders.map((provider) => (
          <li key={provider} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
            {PROVIDER_NAMES[provider]}
            <ConfirmButton
              variant="plain"
              size="sm"
              title={`Bỏ liên kết ${PROVIDER_NAMES[provider]}?`}
              description="Lần sau không đăng nhập bằng cách này được nữa."
              confirmLabel="Bỏ liên kết"
              onConfirm={() => unlink.mutate(provider === "GOOGLE" ? "google" : "facebook")}
            >
              Bỏ liên kết
            </ConfirmButton>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function SessionsSection() {
  const { data: sessions, error } = useSessions();
  const revoke = useRevokeSession();
  const others = sessions?.filter((s) => !s.current) ?? [];
  return (
    <Section
      title="Thiết bị đang đăng nhập"
      description="Thấy thiết bị lạ thì đăng xuất nó, rồi đổi mật khẩu."
      action={
        others.length > 0 && (
          <ConfirmButton variant="plain" title="Đăng xuất mọi thiết bị khác?" description="Thiết bị bạn đang dùng vẫn giữ đăng nhập." confirmLabel="Đăng xuất" onConfirm={() => revoke.mutate(undefined)}>
            Đăng xuất thiết bị khác
          </ConfirmButton>
        )
      }
    >
      <FormError>{error?.message}</FormError>
      {!sessions && !error && <div className="h-16 animate-pulse rounded-md bg-muted" />}
      <ul className="divide-y">
        {sessions?.map((session) => (
          <SessionRow key={session.id} session={session} onRevoke={() => revoke.mutate(session.id)} />
        ))}
      </ul>
    </Section>
  );
}

function SessionRow({ session, onRevoke }: { session: Session; onRevoke: () => void }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0">
      <div>
        <p className="font-medium">{session.device}</p>
        <p className="text-[13px] text-muted-foreground">
          {[PROVIDER_NAMES[session.loginMethod], session.ipAddress, `dùng lần cuối ${formatDateTime(session.lastSeenAt)}`].filter(Boolean).join(", ")}
        </p>
      </div>
      {session.current ? (
        <span className="text-[13px] font-medium text-primary">Thiết bị này</span>
      ) : (
        <Button variant="plain" size="sm" onClick={onRevoke}>
          Đăng xuất
        </Button>
      )}
    </li>
  );
}
