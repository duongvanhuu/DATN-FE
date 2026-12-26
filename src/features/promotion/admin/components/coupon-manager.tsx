"use client";

import { cn } from "cn";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { Coupon } from "@/lib/api-types";
import { formatDateTime, formatNumber } from "@/lib/format";

import { conditionText, discountText } from "../../coupon-text";
import { COUPON_STATE, couponState, type CouponState } from "../coupon-form-values";
import { useCoupons, useToggleCoupon } from "../hooks";
import { CouponForm } from "./coupon-form";

const TABS = [
  { value: null, label: "Đang chạy" },
  { value: "tat", label: "Đã tắt, hết hạn" },
  { value: "het", label: "Tất cả" },
] as const;
const ACTIVE = { tat: false, het: undefined };

const params = { tab: parseAsStringLiteral(["tat", "het"]), page: parseAsInteger.withDefault(1), editing: parseAsString };

/** Danh sách, hoặc form của mã đang sửa. Mã đang sửa nằm trong địa chỉ trang để nút Quay lại của trình duyệt về đúng danh sách. */
export function CouponManager() {
  const [{ tab, page, editing }, setView] = useQueryStates(params, { history: "push", urlKeys: { tab: "loc", page: "trang", editing: "sua" } });
  const { data, error, dataUpdatedAt, isPlaceholderData } = useCoupons({ active: tab ? ACTIVE[tab] : true, page, size: 30 });
  // Giữ mã đã bấm Sửa: danh sách tự tải lại mà mã đó vừa hết hạn hay sang trang khác thì form đang gõ dở không được đóng theo
  const [opened, setOpened] = useState<Coupon | null>(null);
  const coupon = opened && String(opened.id) === editing ? opened : data?.data.find(({ id }) => String(id) === editing);
  const edit = (row: Coupon) => {
    setOpened(row);
    void setView({ editing: String(row.id) });
  };
  const close = () => {
    setOpened(null);
    void setView({ editing: null });
  };
  if (editing === "moi" || coupon) return <CouponForm key={editing} coupon={coupon ?? null} onDone={close} />;
  return (
    <>
      <div className="mb-3">
        <Button onClick={() => void setView({ editing: "moi" })}>Tạo mã giảm giá</Button>
      </div>
      <StatusTabs label="Lọc mã giảm giá" tabs={[...TABS]} current={tab} onChange={(next) => void setView({ tab: next, page: null })} />
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setView({ page: null })} title={tab ? "Không có mã nào" : "Không có mã nào đang chạy"}>
          {!tab && "Mã chưa tới ngày nằm ở mục Tất cả."}
        </EmptyList>
      )}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Table>
            <thead>
              <tr>
                <th scope="col">Mã</th>
                <th scope="col">Mức giảm</th>
                <th scope="col" className="text-right!">Đã dùng</th>
                <th scope="col">Thời gian</th>
                <th scope="col">Trạng thái</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {data.data.map((row) => (
                <CouponRow key={row.id} coupon={row} state={couponState(row, dataUpdatedAt)} onEdit={() => edit(row)} />
              ))}
            </tbody>
          </Table>
          <Pager meta={data.meta} onPage={(next) => void setView({ page: next })} />
        </div>
      )}
    </>
  );
}

const STATE_STYLE: Record<CouponState, string> = { RUNNING: "font-medium text-primary", UPCOMING: "text-link", USED_UP: "text-buy", ENDED: "text-muted-foreground", OFF: "text-muted-foreground" };

function CouponRow({ coupon, state, onEdit }: { coupon: Coupon; state: CouponState; onEdit: () => void }) {
  const toggle = useToggleCoupon();
  const { code, name, usedCount, usageLimit, startsAt, endsAt, isActive, isPublic, customerGroupId, categoryIds, productIds } = coupon;
  const condition = conditionText({ ...coupon, appliesTo: categoryIds.length + productIds.length > 0 ? "một số món" : null });
  return (
    <tr className="align-top">
      <td className="min-w-40">
        <b className="font-medium">{code}</b>
        <span className="block text-[13px] text-muted-foreground">{name}</span>
      </td>
      <td className="min-w-52">
        {discountText(coupon)}
        <span className="block text-[13px] text-muted-foreground">{[condition, customerGroupId && "Riêng một nhóm khách", isPublic && "Hiện ở giỏ hàng"].filter(Boolean).join(". ")}</span>
      </td>
      <td className="text-right whitespace-nowrap tabular-nums">
        {formatNumber(usedCount)}
        {usageLimit !== null && ` / ${formatNumber(usageLimit)}`}
      </td>
      <td className="text-[13px] whitespace-nowrap tabular-nums">
        {formatDateTime(startsAt)}
        <span className="block">tới {formatDateTime(endsAt)}</span>
      </td>
      <td className={cn("whitespace-nowrap", STATE_STYLE[state])}>{COUPON_STATE[state]}</td>
      <td className="text-right whitespace-nowrap">
        {state !== "ENDED" && (
          <Button variant="plain" size="sm" className="mr-2" aria-label={`${isActive ? "Tắt" : "Bật"} mã ${code}`} disabled={toggle.isPending} onClick={() => toggle.mutate(coupon)}>
            {isActive ? "Tắt" : "Bật"}
          </Button>
        )}
        <Button variant="plain" size="sm" aria-label={`Sửa mã ${code}`} onClick={onEdit}>
          Sửa
        </Button>
      </td>
    </tr>
  );
}
