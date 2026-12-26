"use client";

import Link from "next/link";
import { type ComponentType, type ReactNode, useState } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FormError, SelectField } from "@/components/ui/text-field";
import type { CustomerRow } from "@/lib/api-types";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

import { Section } from "../../components/section";
import { useCan } from "../../hooks";
import { useCustomer, useCustomerGroups, useResetCustomerMfa, useUpdateCustomer } from "../hooks";

type Props = {
  id: number;
  /** Danh sách đơn của khách, do trang đưa vào vì nó thuộc khối đơn hàng */
  orders: ReactNode;
  /** Mục điểm tích luỹ, thuộc khối khuyến mãi */
  Points: ComponentType<{ customerId: number; balance: number }>;
};

export function CustomerScreen({ id, orders, Points }: Props) {
  const { data: customer, error } = useCustomer(id);
  const canProcess = useCan("order.process");
  if (error?.code === "NOT_FOUND") {
    return (
      <Notice heading="h2" title="Không có khách này">
        Khách đã xoá tài khoản, hoặc đây là tài khoản nhân viên.
      </Notice>
    );
  }
  if (error && !customer) return <FormError>{error.message}</FormError>;
  if (!customer) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h2 className="text-base font-bold">
          {customer.fullName}
          {customer.status === "LOCKED" && <span className="ml-2 text-[13px] font-medium text-buy">Đã khoá</span>}
        </h2>
        {canProcess && (
          <Link href={`/admin/don-hang/moi?khach=${id}`} className={buttonVariants({ variant: "outline" })}>
            Tạo đơn cho khách này
          </Link>
        )}
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <Totals customer={customer} />
          {orders}
        </div>
        <aside className="flex min-w-0 flex-col gap-3">
          <Section title="Liên hệ">
            <p className="break-words">
              {customer.email}
              {customer.phone && (
                <a href={`tel:${customer.phone}`} className="block text-link hover:underline">
                  {customer.phone}
                </a>
              )}
            </p>
          </Section>
          <Group key={customer.customerGroupId} customer={customer} />
          <Points customerId={id} balance={customer.pointBalance} />
          <Access customer={customer} />
        </aside>
      </div>
    </>
  );
}

function Totals({ customer: { orderCount, totalSpent, lastOrderAt } }: { customer: CustomerRow }) {
  const items = [
    { label: "Số đơn, không kể đơn huỷ", value: formatNumber(orderCount) },
    { label: "Đã mua, trừ tiền đã hoàn", value: formatMoney(totalSpent) },
    { label: "Đơn gần nhất", value: lastOrderAt ? formatDate(lastOrderAt) : "Chưa mua" },
  ];
  return (
    <dl className="grid gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-3">
      {items.map(({ label, value }) => (
        <div key={label} className="bg-card px-4 py-3">
          <dt className="text-[13px] text-muted-foreground">{label}</dt>
          <dd className="text-lg font-medium tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Nhóm quyết định giá sỉ khách được hưởng. Đơn đã đặt giữ giá cũ. */
function Group({ customer }: { customer: CustomerRow }) {
  const groups = useCustomerGroups().data ?? [];
  const canWrite = useCan("customer.write");
  const update = useUpdateCustomer(customer.id);
  const current = customer.customerGroupId ?? 0;
  const [chosen, setChosen] = useState(current);
  if (!canWrite) return <Section title="Nhóm khách" description={customer.groupName ?? "Khách lẻ"} />;
  return (
    <Section title="Nhóm khách">
      <SelectField label="Tính giá theo nhóm" required hint="Áp dụng từ lần mua sau, đơn đã đặt giữ giá cũ" value={chosen} onChange={(event) => setChosen(Number(event.target.value))}>
        <option value={0}>Khách lẻ</option>
        {groups
          .filter(({ id, isActive }) => isActive || id === current)
          .map(({ id, name, isActive }) => (
            <option key={id} value={id}>
              {name}
              {!isActive && " (đã tắt)"}
            </option>
          ))}
      </SelectField>
      <Button size="sm" className="mt-3" disabled={chosen === current || update.isPending} onClick={() => update.mutate({ patch: { customerGroupId: chosen }, done: "Đã đổi nhóm khách" })}>
        Đổi nhóm
      </Button>
    </Section>
  );
}

function Access({ customer }: { customer: CustomerRow }) {
  const { id, fullName, status, mfaEnabled } = customer;
  const canWrite = useCan("customer.write");
  const canResetMfa = useCan("user.manage");
  const update = useUpdateCustomer(id);
  const resetMfa = useResetCustomerMfa(id);
  const isLocked = status === "LOCKED";
  return (
    <Section title="Tài khoản" description={isLocked ? "Đang bị khoá, khách không đăng nhập được." : "Đang hoạt động."}>
      <p>Xác thực 2 bước: {mfaEnabled ? "đã bật" : "chưa bật"}</p>
      <div className="mt-3 flex flex-wrap gap-2 empty:hidden">
        {canWrite &&
          (isLocked ? (
            <Button variant="plain" size="sm" disabled={update.isPending} onClick={() => update.mutate({ patch: { status: "ACTIVE" }, done: `Đã mở khoá cho ${fullName}` })}>
              Mở khoá
            </Button>
          ) : (
            <ConfirmButton
              variant="plain"
              size="sm"
              disabled={update.isPending}
              title={`Khoá tài khoản của ${fullName}?`}
              description="Khách bị đăng xuất ngay khỏi mọi thiết bị. Đơn đang giao vẫn giao, muốn dừng thì huỷ ở trang đơn."
              confirmLabel="Khoá"
              onConfirm={() => update.mutate({ patch: { status: "LOCKED" }, done: `Đã khoá tài khoản của ${fullName}` })}
            >
              Khoá tài khoản
            </ConfirmButton>
          ))}
        {canResetMfa && mfaEnabled && (
          <ConfirmButton
            variant="plain"
            size="sm"
            disabled={resetMfa.isPending}
            title="Đã chắc đây đúng là chủ tài khoản?"
            description="Gọi vào số điện thoại của đơn cũ và hỏi nội dung đơn trước khi gỡ. Gỡ xong, khách bị đăng xuất khỏi mọi thiết bị và nhận email báo."
            confirmLabel="Gỡ 2FA"
            onConfirm={() => resetMfa.mutate()}
          >
            Gỡ 2FA
          </ConfirmButton>
        )}
      </div>
    </Section>
  );
}
