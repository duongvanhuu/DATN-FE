"use client";

import Link from "next/link";

import { useLogout, useMe } from "../hooks";

/** @param signedIn server thấy cookie đăng nhập. Khách vãng lai thì không gọi /me, vì chắc chắn nhận 401. */
export function AccountLinks({ signedIn = false }: { signedIn?: boolean }) {
  const { data: me, isLoading } = useMe(signedIn);
  const logout = useLogout();
  if (isLoading) {
    return <span className="inline-block w-32" aria-hidden="true" />;
  }
  if (!me) {
    return (
      <>
        <Link href="/dang-ky">Đăng ký</Link>
        <Link href="/dang-nhap">Đăng nhập</Link>
      </>
    );
  }
  return (
    <>
      {me.userType === "STAFF" && <Link href="/admin">Quản trị</Link>}
      <Link href="/tai-khoan">{me.fullName}</Link>
      <button type="button" onClick={() => logout.mutate()} disabled={logout.isPending}>
        Đăng xuất
      </button>
    </>
  );
}
