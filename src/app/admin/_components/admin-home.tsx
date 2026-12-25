"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { Notice } from "@/components/notice";
import { useMe } from "@/features/account/hooks";

import { allowedGroups } from "./admin-links";

/** Chưa có trang tổng quan (giai đoạn 5), nên vào thẳng mục đầu tiên người này được xem. */
export function AdminHome() {
  const router = useRouter();
  const { data: me } = useMe();
  const first = me && allowedGroups(me.permissions).at(0)?.links.at(0);
  useEffect(() => {
    if (first) router.replace(first.href);
  }, [first, router]);
  return first || !me ? null : <Notice title="Tài khoản này chưa được giao việc nào">Nhờ quản trị viên gán vai trò cho bạn.</Notice>;
}
