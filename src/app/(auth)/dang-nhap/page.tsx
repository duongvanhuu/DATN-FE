import type { Metadata } from "next";
import Link from "next/link";

import { LoginForm } from "@/features/account/components/login-form";
import { SocialButtons } from "@/features/account/components/social-buttons";
import { withReturnTo } from "@/lib/return-to";

import { AuthPage } from "../_components/auth-page";

export const metadata: Metadata = { title: "Đăng nhập" };

export default function LoginPage({ searchParams }: PageProps<"/dang-nhap">) {
  return (
    <AuthPage title="Đăng nhập" searchParams={searchParams}>
      {({ returnTo, error }) => (
        <div className="flex flex-col gap-5">
          <LoginForm returnTo={returnTo} oauthError={error} />
          <SocialButtons returnTo={returnTo} />
          <p className="text-center">
            Chưa có tài khoản?{" "}
            <Link href={withReturnTo("/dang-ky", returnTo)} className="font-medium text-link hover:underline">
              Đăng ký
            </Link>
          </p>
        </div>
      )}
    </AuthPage>
  );
}
