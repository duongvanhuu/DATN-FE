import type { Metadata } from "next";
import Link from "next/link";

import { RegisterForm } from "@/features/account/components/register-form";
import { SocialButtons } from "@/features/account/components/social-buttons";
import { withReturnTo } from "@/lib/return-to";

import { AuthPage } from "../_components/auth-page";

export const metadata: Metadata = { title: "Đăng ký" };

export default function RegisterPage({ searchParams }: PageProps<"/dang-ky">) {
  return (
    <AuthPage title="Tạo tài khoản" intro="Để xem lại đơn cũ, lưu địa chỉ và tích điểm." searchParams={searchParams}>
      {({ returnTo }) => (
        <div className="flex flex-col gap-5">
          <RegisterForm returnTo={returnTo} />
          <SocialButtons returnTo={returnTo} />
          <p className="text-center">
            Đã có tài khoản?{" "}
            <Link href={withReturnTo("/dang-nhap", returnTo)} className="font-medium text-link hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>
      )}
    </AuthPage>
  );
}
