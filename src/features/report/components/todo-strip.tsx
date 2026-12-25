"use client";

import { cn } from "cn";
import Link from "next/link";

import { useCan } from "@/features/account/hooks";
import type { DashboardTodo } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { useTodo } from "../hooks";
import { LoadError } from "./panel";

/** Có `href` khi màn hình đó đã làm xong. Các mục đơn hàng nối vào cùng lúc với trang đơn hàng. */
const ITEMS: { key: keyof DashboardTodo; label: string; href?: string }[] = [
  { key: "toConfirm", label: "Chờ xác nhận" },
  { key: "toPack", label: "Chờ đóng gói" },
  { key: "deliveryProblems", label: "Giao có vấn đề" },
  { key: "toRefund", label: "Cần hoàn tiền" },
  { key: "paymentReview", label: "Kiểm tra thanh toán" },
  { key: "returns", label: "Yêu cầu trả hàng" },
  { key: "openTickets", label: "Khách chờ trả lời" },
  { key: "lowStock", label: "Sắp hết hàng", href: "/admin/ton-kho?sap-het=true" },
];

const CELL = "flex flex-col items-center justify-center gap-0.5 bg-card px-2 py-3 text-center";

/** Số ở thời điểm này, không theo khoảng ngày đang chọn, nên nằm trên hàng lọc. */
export function TodoStrip() {
  const { data, error, refetch } = useTodo();
  const canSeeStock = useCan("inventory.read");
  if (error) {
    return (
      <div className="rounded-lg bg-card p-4">
        <LoadError error={error} onRetry={() => void refetch()} />
      </div>
    );
  }
  return (
    <section aria-label="Việc cần xử lý" className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-4 xl:grid-cols-8">
      {ITEMS.map(({ key, label, href }) => {
        const count = data?.[key];
        const content = (
          <>
            <span className={cn("text-xl font-medium", !count && "text-muted-foreground", href && count && "text-link")}>{count === undefined ? "–" : formatNumber(count)}</span>
            <span className="text-[13px] text-muted-foreground">{label}</span>
          </>
        );
        return href && canSeeStock ? (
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
