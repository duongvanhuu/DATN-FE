import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";

import { AlreadySignedIn } from "@/features/account/components/already-signed-in";
import { LoginForm } from "@/features/account/components/login-form";
import { loginReason } from "@/features/account/login-reason";
import { SocialButtons } from "@/features/account/components/social-buttons";
import { withReturnTo } from "@/lib/return-to";

import { AuthPage } from "../_components/auth-page";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function LoginPage({ searchParams }: PageProps<"/dang-nhap">) {
  return (
    <AuthPage title="Đăng nhập" searchParams={searchParams}>
      {async ({ returnTo, error }) => (
        <AlreadySignedIn signedIn={(await cookies()).has("access_token")} returnTo={returnTo}>
          <div className="flex flex-col gap-5">
            <Reason returnTo={returnTo} />
            <LoginForm returnTo={returnTo} oauthError={error} />
            <SocialButtons returnTo={returnTo} />
            <p className="text-center">
              Chưa có tài khoản?{" "}
              <Link href={withReturnTo("/dang-ky", returnTo)} className="font-medium text-link hover:underline">
                Đăng ký
              </Link>
            </p>
          </div>
        </AlreadySignedIn>
      )}
    </AuthPage>
  );
}

function Reason({ returnTo }: { returnTo: string }) {
  const reason = loginReason(returnTo);
  if (!reason) return null;
  return (
    <p className="rounded-md bg-primary-soft px-3 py-2.5 text-[13px] leading-relaxed text-primary-dark">
      {reason.text}
      {reason.link && (
        <>
          {" "}
          <Link href={reason.link.href} className="font-medium text-link underline">
            {reason.link.label}
          </Link>
          .
        </>
      )}
    </p>
  );
}
