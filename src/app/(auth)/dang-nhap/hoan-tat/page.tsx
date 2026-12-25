import type { Metadata } from "next";

import { OauthProfileLoader } from "@/features/account/components/oauth-profile-form";

import { AuthPage } from "../../_components/auth-page";

export const metadata: Metadata = { title: "Hoàn tất đăng ký" };

export default function OauthProfilePage({ searchParams }: PageProps<"/dang-nhap/hoan-tat">) {
  return (
    <AuthPage title="Hoàn tất đăng ký" intro="Kiểm tra lại thông tin, sau đó tài khoản dùng được ngay." searchParams={searchParams}>
      {({ returnTo }) => <OauthProfileLoader returnTo={returnTo} />}
    </AuthPage>
  );
}
