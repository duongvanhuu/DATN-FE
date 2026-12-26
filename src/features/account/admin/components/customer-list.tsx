"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

import { Button } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { CustomerRow } from "@/lib/api-types";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

import { useCustomerGroups, useCustomers } from "../hooks";

const params = { q: parseAsString.withDefault(""), groupId: parseAsInteger, page: parseAsInteger.withDefault(1) };

export function CustomerList() {
  const [{ q, groupId, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { groupId: "nhom", page: "trang" } });
  const { data, error, isPlaceholderData } = useCustomers({ q: q || undefined, groupId: groupId ?? undefined, page, size: 30 });
  const groups = useCustomerGroups().data ?? [];
  return (
    <>
      <form
        className="mb-3 flex flex-wrap items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void setFilter({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() || null, page: null });
        }}
      >
        <input
          key={q}
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Tên, email, số điện thoại"
          aria-label="Tìm khách"
          className="h-10 max-w-md min-w-0 flex-[1_1_240px] rounded-md border border-input bg-card px-2.5"
        />
        <Button type="submit" variant="outline">
          Tìm
        </Button>
        <select
          aria-label="Nhóm khách"
          value={groupId ?? ""}
          onChange={(event) => void setFilter({ groupId: Number(event.target.value) || null, page: null })}
          className="h-10 rounded-md border border-input bg-card px-2.5"
        >
          <option value="">Mọi nhóm</option>
          {groups.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </form>
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={q || groupId ? "Không có khách nào khớp" : "Chưa có khách nào tạo tài khoản"}>
          Khách đặt hàng không đăng nhập thì tìm bằng số điện thoại ở trang Đơn hàng.
        </EmptyList>
      )}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <CustomerTable rows={data.data} />
          <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
        </div>
      )}
    </>
  );
}

const CustomerTable = ({ rows }: { rows: CustomerRow[] }) => (
  <Table>
    <thead>
      <tr>
        <th scope="col">Khách</th>
        <th scope="col">Liên hệ</th>
        <th scope="col">Nhóm</th>
        <th scope="col" className="text-right!">Số đơn</th>
        <th scope="col" className="text-right!">Đã mua</th>
        <th scope="col">Đơn gần nhất</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(({ id, fullName, status, email, phone, groupName, orderCount, totalSpent, lastOrderAt }) => (
        <tr key={id} className="align-top hover:bg-muted/60">
          <td className="min-w-40">
            <Link href={`/admin/khach-hang/${id}`} className="font-medium text-link hover:underline">
              {fullName}
            </Link>
            {status === "LOCKED" && <span className="block text-[13px] text-buy">Đã khoá</span>}
          </td>
          <td className="min-w-44">
            {email}
            {phone && <span className="block text-[13px] text-muted-foreground">{phone}</span>}
          </td>
          <td className="min-w-28">{groupName ?? <span className="text-muted-foreground">Khách lẻ</span>}</td>
          <td className="text-right tabular-nums">{formatNumber(orderCount)}</td>
          <td className="text-right font-medium whitespace-nowrap tabular-nums">{formatMoney(totalSpent)}</td>
          <td className="whitespace-nowrap tabular-nums">{lastOrderAt ? formatDate(lastOrderAt) : <span className="text-muted-foreground">Chưa mua</span>}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);
