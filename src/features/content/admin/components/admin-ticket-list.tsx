"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";

import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { StatusTabs } from "@/components/ui/status-tabs";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { AdminTicketRow } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { TicketBadge } from "../../components/ticket-badge";
import { TICKET_STATUS, TICKET_STATUSES, TICKET_TYPE } from "../../support";
import { useAdminTickets, useTicketCount } from "../hooks";

const params = { status: parseAsStringLiteral(TICKET_STATUSES), page: parseAsInteger.withDefault(1) };

export function AdminTicketList() {
  const [{ status, page }, setFilter] = useQueryStates(params, { history: "push", urlKeys: { status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useAdminTickets({ status: status ?? undefined, page, size: 30 });
  const waiting = useTicketCount({ status: "OPEN" });
  return (
    <>
      <StatusTabs
        label="Trạng thái yêu cầu"
        tabs={[{ value: null, label: "Tất cả" }, ...TICKET_STATUSES.map((value) => ({ value, label: TICKET_STATUS[value], count: value === "OPEN" ? waiting : undefined }))]}
        current={status}
        onChange={(next) => void setFilter({ status: next, page: null })}
      />
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title={status === "OPEN" ? "Không còn ai chờ trả lời" : status ? "Không có yêu cầu nào" : "Chưa có khách nào hỏi"} />}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          {status === "OPEN" && <p className="mb-2 text-[13px] text-muted-foreground">Người chờ lâu nhất đứng đầu.</p>}
          <TicketTable rows={data.data} />
          <Pager meta={data.meta} onPage={(next) => void setFilter({ page: next })} />
        </div>
      )}
    </>
  );
}

const TicketTable = ({ rows }: { rows: AdminTicketRow[] }) => (
  <Table>
    <thead>
      <tr>
        <th scope="col">Yêu cầu</th>
        <th scope="col">Khách</th>
        <th scope="col">Loại</th>
        <th scope="col">Người phụ trách</th>
        <th scope="col">Trạng thái</th>
        <th scope="col">Cập nhật</th>
      </tr>
    </thead>
    <tbody>
      {rows.map(({ code, subject, contactName, type, assigneeName, status, updatedAt }) => (
        <tr key={code} className="align-top hover:bg-muted/60">
          <td className="min-w-56">
            <Link href={`/admin/ho-tro/${code}`} className="font-medium text-link hover:underline">
              {subject}
            </Link>
            <span className="block text-[13px] text-muted-foreground">{code}</span>
          </td>
          <td className="min-w-32">{contactName}</td>
          <td className={cn("whitespace-nowrap", type === "COMPLAINT" && "font-medium text-buy")}>{TICKET_TYPE[type]}</td>
          <td className="min-w-32">{assigneeName ?? <span className="text-muted-foreground">Chưa ai nhận</span>}</td>
          <td>
            <TicketBadge status={status} />
          </td>
          <td className="whitespace-nowrap tabular-nums">{formatDateTime(updatedAt)}</td>
        </tr>
      ))}
    </tbody>
  </Table>
);
