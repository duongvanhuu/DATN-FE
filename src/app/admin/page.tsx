import type { Metadata } from "next";

import { AdminHome } from "./_components/admin-home";

export const metadata: Metadata = { title: "Tổng quan" };
/** Khung quản trị chờ biết quyền rồi mới hiện trang bên trong, nên mọi trang ở đây đều tắt kiểm tra "chuyển trang tức thì" của Next. */
export const instant = false;

export default function AdminPage() {
  return <AdminHome />;
}
