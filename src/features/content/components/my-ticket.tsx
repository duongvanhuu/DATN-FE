"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";

import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import type { MessageInput } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { myTicketKey, sendMyMessage, useMyTicket } from "../hooks";
import { TICKET_TYPE } from "../support";
import { MessageForm } from "./message-form";
import { TicketBadge } from "./ticket-badge";
import { TicketMessages } from "./ticket-messages";

export function MyTicket({ code }: { code: string }) {
  const queryClient = useQueryClient();
  const { data: ticket, error } = useMyTicket(code);
  const [unsent, setUnsent] = useState("");
  if (error?.code === "NOT_FOUND") {
    return (
      <Notice
        title="Không có yêu cầu này"
        action={
          <Link href="/tai-khoan/ho-tro" className={buttonVariants()}>
            Xem các yêu cầu của bạn
          </Link>
        }
      >
        Yêu cầu gửi bằng tài khoản khác thì đăng nhập đúng tài khoản đó để xem.
      </Notice>
    );
  }
  // Cửa hàng đóng yêu cầu đúng lúc khách đang viết: ô viết biến mất, nên giữ lại chữ cho khách chép sang yêu cầu mới
  const send = async (body: MessageInput) => {
    setUnsent(body.content);
    await sendMyMessage(code, body);
    setUnsent("");
  };
  if (error && !ticket) return <FormError>{error.message}</FormError>;
  if (!ticket) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="flex flex-col gap-2.5">
      <section aria-label="Yêu cầu" className="rounded-lg bg-card p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-lg font-bold break-words">{ticket.subject}</h1>
          <TicketBadge status={ticket.status} />
        </div>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {TICKET_TYPE[ticket.type]} {ticket.code}, gửi lúc {formatDateTime(ticket.createdAt)}
          {ticket.orderCode && (
            <>
              , về đơn{" "}
              <Link href={`/tai-khoan/don-hang/${ticket.orderCode}`} className="text-link hover:underline">
                {ticket.orderCode}
              </Link>
            </>
          )}
        </p>
      </section>
      <TicketMessages messages={ticket.messages} />
      {ticket.status === "CLOSED" ? (
        <Notice
          heading="h2"
          title="Yêu cầu này đã đóng"
          action={
            <Link href={ticket.orderCode ? `/ho-tro?don=${ticket.orderCode}` : "/ho-tro"} className={buttonVariants()}>
              Gửi yêu cầu mới
            </Link>
          }
        >
          Cần hỏi thêm thì gửi yêu cầu mới, nhắc mã {ticket.code} để cửa hàng tìm lại nhanh.
          {unsent && (
            <div role="alert" className="mt-3 text-left text-foreground">
              Tin bạn vừa viết chưa gửi được, chép lại nếu cần:
              <p className="mt-1 rounded-md border p-3 break-words whitespace-pre-wrap select-all">{unsent}</p>
            </div>
          )}
        </Notice>
      ) : (
        <MessageForm
          label={ticket.status === "OPEN" ? "Nhắn thêm" : "Trả lời cửa hàng"}
          onSend={send}
          onSettled={() => queryClient.invalidateQueries({ queryKey: myTicketKey(code) })}
        />
      )}
    </div>
  );
}
