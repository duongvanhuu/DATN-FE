"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";

import { buttonVariants } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { FormError } from "@/components/ui/text-field";
import { formatDateTime } from "@/lib/format";

import { useMyTickets } from "../hooks";
import { TICKET_TYPE } from "../support";
import { TicketBadge } from "./ticket-badge";

const NewTicketLink = () => (
  <Link href="/ho-tro" className={buttonVariants()}>
    Gửi yêu cầu mới
  </Link>
);

export function MyTickets() {
  const [page, setPage] = useQueryState("trang", parseAsInteger.withDefault(1).withOptions({ history: "push" }));
  const { data, error, isPlaceholderData } = useMyTickets(page);
  if (error && !data) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  if (data.data.length === 0) {
    return (
      <EmptyList meta={data.meta} onFirstPage={() => void setPage(null)} title="Bạn chưa gửi yêu cầu nào" action={<NewTicketLink />}>
        Hỏi về hàng, về đơn, hoặc khiếu nại. Cửa hàng trả lời ở đây và qua email.
      </EmptyList>
    );
  }
  return (
    <>
      <div className="mb-3">
        <NewTicketLink />
      </div>
      <div className={cn(isPlaceholderData && "opacity-60")}>
        <ul className="divide-y overflow-hidden rounded-lg bg-card">
          {data.data.map(({ code, type, subject, status, updatedAt }) => (
            <li key={code}>
              <Link href={`/tai-khoan/ho-tro/${code}`} className="block px-4 py-3 hover:bg-primary-soft">
                <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <b className="font-medium">{subject}</b>
                  <TicketBadge status={status} />
                </span>
                <span className="text-[13px] text-muted-foreground">
                  {TICKET_TYPE[type]} {code}, cập nhật {formatDateTime(updatedAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Pager meta={data.meta} onPage={(next) => void setPage(next)} />
      </div>
    </>
  );
}
