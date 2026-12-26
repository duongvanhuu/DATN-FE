"use client";

import { cn } from "cn";
import Link from "next/link";

import { useMe } from "@/features/account/hooks";
import type { DashboardTodo } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { useTodo } from "../hooks";
import { LoadError } from "./panel";

/** Có `href` khi màn hình đó đã làm xong. Backend đếm các mục này y như bộ lọc của danh sách được mở ra. */
const ITEMS: { key: keyof DashboardTodo; label: string; href: string; permission: string }[] = [
  { key: "toConfirm", label: "đơn chờ xác nhận", href: "/admin/don-hang?trang-thai=PENDING", permission: "order.read" },
  { key: "toPack", label: "đơn chờ đóng gói", href: "/admin/don-hang?trang-thai=CONFIRMED", permission: "order.read" },
  { key: "cancelRequests", label: "khách xin huỷ", href: "/admin/don-hang?viec=CANCEL_REQUESTED", permission: "order.read" },
  { key: "deliveryProblems", label: "đơn giao có vấn đề", href: "/admin/don-hang?viec=DELIVERY_PROBLEM", permission: "order.read" },
  { key: "toRefund", label: "đơn cần hoàn tiền", href: "/admin/don-hang?viec=NEEDS_REFUND", permission: "order.read" },
  { key: "paymentReview", label: "thanh toán cần kiểm tra", href: "/admin/don-hang?viec=PAYMENT_REVIEW", permission: "order.read" },
  { key: "returns", label: "yêu cầu trả hàng", href: "/admin/tra-hang?trang-thai=REQUESTED", permission: "order.read" },
  { key: "openTickets", label: "khách chờ trả lời", href: "/admin/ho-tro?trang-thai=OPEN", permission: "support.handle" },
  { key: "lowStock", label: "món sắp hết hàng", href: "/admin/ton-kho?sap-het=true", permission: "inventory.read" },
];

const ITEM = "flex min-h-10 items-center gap-2 rounded-md px-2 py-1";

/** Một dải, chỉ nêu việc đang chờ: số 0 không phải việc. Là số lúc này, không theo khoảng ngày đang chọn. */
export function TodoStrip() {
  const { data, error, refetch } = useTodo();
  const permissions = useMe().data?.permissions ?? [];
  const waiting = ITEMS.filter(({ key }) => data?.[key]);
  return (
    <section aria-labelledby="viec-can-lam" className="flex flex-col gap-x-3 rounded-lg bg-card px-4 py-2 sm:flex-row sm:items-start">
      <h2 id="viec-can-lam" className="flex min-h-10 shrink-0 items-center font-medium">
        Cần làm
      </h2>
      {error ? (
        <div className="py-1">
          <LoadError error={error} onRetry={() => void refetch()} />
        </div>
      ) : !data ? (
        <div className="my-2 h-6 flex-1 animate-pulse rounded-md bg-muted" />
      ) : waiting.length === 0 ? (
        <p className="flex min-h-10 items-center text-muted-foreground">Không còn việc nào đang chờ.</p>
      ) : (
        <ul className="grid min-w-0 flex-1 grid-cols-2 gap-x-2 md:flex md:flex-wrap md:gap-x-4">
          {waiting.map(({ key, label, href, permission }) => {
            const content = (
              <>
                <b className={cn("min-w-6 text-right text-lg tabular-nums", key === "lowStock" || key === "cancelRequests" || key === "deliveryProblems" ? "text-buy" : "text-link")}>{formatNumber(data[key])}</b>
                <span>{label}</span>
              </>
            );
            return (
              <li key={key}>
                {permissions.includes(permission) ? (
                  <Link href={href} className={cn(ITEM, "hover:bg-primary-soft")}>
                    {content}
                  </Link>
                ) : (
                  <span className={ITEM}>{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
