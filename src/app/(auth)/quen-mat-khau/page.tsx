import type { Metadata } from "next";
import Link from "next/link";

import { ResetPasswordForm } from "@/features/account/components/reset-password-form";
import { withReturnTo } from "@/lib/return-to";

import { AuthPage } from "../_components/auth-page";

export const metadata: Metadata = { title: "Quên mật khẩu" };

export default function ResetPasswordPage({ searchParams }: PageProps<"/quen-mat-khau">) {
  return (
    <AuthPage title="Quên mật khẩu" intro="Nhập email, lấy mã rồi đặt mật khẩu mới." searchParams={searchParams}>
      {({ returnTo }) => (
        <div className="flex flex-col gap-5">
          <ResetPasswordForm returnTo={returnTo} />
          <Link href={withReturnTo("/dang-nhap", returnTo)} className="text-center text-link hover:underline">
            Quay lại đăng nhập
          </Link>
        </div>
      )}
    </AuthPage>
  );
}
