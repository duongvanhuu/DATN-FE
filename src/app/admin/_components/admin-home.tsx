"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Notice } from "@/components/notice";
import { useMe } from "@/features/account/hooks";
import { Overview } from "@/features/report/components/overview";

import { AdminHeading } from "./admin-heading";
import { allowedGroups } from "./admin-links";

/** Người không được xem doanh thu, như nhân viên kho, thì vào thẳng mục đầu tiên họ được xem. */
export function AdminHome() {
  const router = useRouter();
  const { data: me } = useMe();
  const first = me && allowedGroups(me.permissions).at(0)?.links.at(0)?.href;
  useEffect(() => {
    if (first && first !== "/admin") router.replace(first);
  }, [first, router]);

  if (first === "/admin") {
    return <Overview heading={(picker) => <AdminHeading title="Tổng quan">{picker}</AdminHeading>} />;
  }
  return first || !me ? null : <Notice title="Tài khoản này chưa được giao việc nào">Nhờ quản trị viên gán vai trò cho bạn.</Notice>;
}
