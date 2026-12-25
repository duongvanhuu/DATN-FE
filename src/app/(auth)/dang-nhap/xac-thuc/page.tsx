import type { Metadata } from "next";

import { MfaForm } from "@/features/account/components/mfa-form";

import { AuthPage } from "../../_components/auth-page";

export const metadata: Metadata = { title: "Xác thực 2 bước" };

export default function MfaPage({ searchParams }: PageProps<"/dang-nhap/xac-thuc">) {
  return (
    <AuthPage title="Xác thực 2 bước" intro="Tài khoản này đã bật thêm một lớp bảo vệ." searchParams={searchParams}>
      {({ returnTo }) => <MfaForm returnTo={returnTo} />}
    </AuthPage>
  );
}
