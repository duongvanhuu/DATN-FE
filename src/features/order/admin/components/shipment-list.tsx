"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";

import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { Shipment } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

import { SHIPMENT_STATUS } from "../../labels";
import { useShipments } from "../hooks";

/** Shop tự giao thì vận đơn chỉ đi qua năm bước này. Các bước còn lại là của hãng vận chuyển, để sau. */
const STATUSES = ["CREATED", "DELIVERING", "DELIVERED", "RETURNED", "CANCELLED"] as const;
const TABS = [{ value: null, label: "Tất cả" }, ...STATUSES.map((value) => ({ value, label: value === "CREATED" ? "Chờ giao" : SHIPMENT_STATUS[value] }))];

const params = { status: parseAsStringLiteral(STATUSES), page: parseAsInteger.withDefault(1) };

export function ShipmentList() {
  const [{ status, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useShipments({ status: status ?? undefined, page, size: 30 });
  return (
    <>
      <StatusTabs label="Trạng thái vận đơn" tabs={TABS} current={status} onChange={(next) => void setFilter({ status: next, page: null })} />
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={status ? "Không có vận đơn nào ở bước này" : "Chưa có vận đơn nào"}>
          Đóng gói xong thì tạo vận đơn ở trang chi tiết đơn hàng.
        </EmptyList>
      )}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <ShipmentTable rows={data.data} />
          <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
        </div>
      )}
    </>
  );
}

function ShipmentTable({ rows }: { rows: Shipment[] }) {
  return (
    <Table>
      <thead>
        <tr>
          <th scope="col">Mã vận đơn</th>
          <th scope="col">Đơn hàng</th>
          <th scope="col">Tình trạng</th>
          <th scope="col" className="text-right!">Thu hộ</th>
          <th scope="col">Dặn người giao</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="align-top hover:bg-muted/60">
            <td className="whitespace-nowrap">
              {row.trackingCode ?? "Chưa có mã"}
              <span className="block text-[13px] text-muted-foreground">Tạo {formatDateTime(row.createdAt)}</span>
            </td>
            <td className="whitespace-nowrap">
              <Link href={`/admin/don-hang/${row.orderCode}`} className="font-medium text-link hover:underline">
                {row.orderCode}
              </Link>
            </td>
            <td className="whitespace-nowrap">{SHIPMENT_STATUS[row.status]}</td>
            <td className="text-right whitespace-nowrap tabular-nums">{row.codAmount > 0 ? formatMoney(row.codAmount) : "Không thu"}</td>
            <td className="min-w-48 break-words">{row.note}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
