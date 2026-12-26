"use client";

import { cn } from "cn";
import Link from "next/link";

import { useMe } from "@/features/account/hooks";
import type { DashboardTodo } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { useTodo } from "../hooks";
import { LoadError } from "./panel";

/** Có `href` khi màn hình đó đã làm xong. Backend đếm các mục này y như bộ lọc của danh sách được mở ra. */
const ITEMS: { key: keyof DashboardTodo; label: string; href?: string; permission?: string }[] = [
  { key: "toConfirm", label: "Chờ xác nhận", href: "/admin/don-hang?trang-thai=PENDING", permission: "order.read" },
  { key: "toPack", label: "Chờ đóng gói", href: "/admin/don-hang?trang-thai=CONFIRMED", permission: "order.read" },
  { key: "deliveryProblems", label: "Giao có vấn đề", href: "/admin/don-hang?viec=DELIVERY_PROBLEM", permission: "order.read" },
  { key: "toRefund", label: "Cần hoàn tiền", href: "/admin/don-hang?viec=NEEDS_REFUND", permission: "order.read" },
  { key: "paymentReview", label: "Kiểm tra thanh toán", href: "/admin/don-hang?viec=PAYMENT_REVIEW", permission: "order.read" },
  { key: "returns", label: "Yêu cầu trả hàng", href: "/admin/tra-hang?trang-thai=REQUESTED", permission: "order.read" },
  { key: "openTickets", label: "Khách chờ trả lời", href: "/admin/ho-tro?trang-thai=OPEN", permission: "support.handle" },
  { key: "lowStock", label: "Sắp hết hàng", href: "/admin/ton-kho?sap-het=true", permission: "inventory.read" },
];

const CELL = "flex flex-col items-center justify-center gap-0.5 bg-card px-2 py-3 text-center";

/** Số ở thời điểm này, không theo khoảng ngày đang chọn, nên nằm trên hàng lọc. */
export function TodoStrip() {
  const { data, error, refetch } = useTodo();
  const permissions = useMe().data?.permissions ?? [];
  if (error) {
    return (
      <div className="rounded-lg bg-card p-4">
        <LoadError error={error} onRetry={() => void refetch()} />
      </div>
    );
  }
  return (
    <section aria-label="Việc cần xử lý" className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-4 xl:grid-cols-8">
      {ITEMS.map(({ key, label, href, permission = "" }) => {
        const count = data?.[key];
        const content = (
          <>
            <span className={cn("text-xl font-medium", !count && "text-muted-foreground", href && count && "text-link")}>{count === undefined ? "–" : formatNumber(count)}</span>
            <span className="text-[13px] text-muted-foreground">{label}</span>
          </>
        );
        return href && permissions.includes(permission) ? (
          <Link key={key} href={href} className={cn(CELL, "hover:bg-primary-soft")}>
            {content}
          </Link>
        ) : (
          <div key={key} className={CELL}>
            {content}
          </div>
        );
      })}
    </section>
  );
}
