"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";
import { FormError, SelectField } from "@/components/ui/text-field";
import { useRoles, useStaff } from "@/features/account/admin/hooks";
import { Section } from "@/features/account/components/section";
import { useCan, useMe } from "@/features/account/hooks";
import type { AdminTicket } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

import { MessageForm } from "../../components/message-form";
import { TicketBadge } from "../../components/ticket-badge";
import { TicketMessages } from "../../components/ticket-messages";
import { TICKET_TYPE } from "../../support";
import { replyTicket, useAdminTicket, useUpdateTicket } from "../hooks";

export function TicketScreen({ code }: { code: string }) {
  const queryClient = useQueryClient();
  const { data: ticket, error } = useAdminTicket(code);
  if (error?.code === "NOT_FOUND") return <Notice heading="h2" title={`Không có yêu cầu ${code}`} />;
  if (error && !ticket) return <FormError>{error.message}</FormError>;
  if (!ticket) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;
  return (
    <>
      <div className="mb-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-base font-bold break-words">{ticket.subject}</h2>
          <TicketBadge status={ticket.status} />
        </div>
        <p className="text-[13px] text-muted-foreground">
          {TICKET_TYPE[ticket.type]} {ticket.code}, gửi lúc {formatDateTime(ticket.createdAt)}
        </p>
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-3">
          <TicketMessages messages={ticket.messages} />
          {ticket.contactEmail ? (
            <MessageForm
              label={ticket.status === "CLOSED" ? "Viết thêm và mở lại" : "Trả lời khách"}
              hint={`Khách nhận qua email ${ticket.contactEmail}${ticket.customerId ? " và ở trang tài khoản" : ""}. Khách chỉ thấy tên cửa hàng, không thấy tên bạn.`}
              onSend={(body) => replyTicket(code, body)}
              onSettled={() => queryClient.invalidateQueries({ queryKey: ["admin"] })}
            />
          ) : (
            <Notice heading="h2" title="Không còn cách trả lời">
              Khách đã xoá tài khoản, tên và email được xoá theo.
            </Notice>
          )}
        </div>
        <aside className="flex min-w-0 flex-col gap-3">
          <Contact ticket={ticket} />
          <Assignee ticket={ticket} />
          <Closing ticket={ticket} />
        </aside>
      </div>
    </>
  );
}

function Contact({ ticket }: { ticket: AdminTicket }) {
  const { contactName, contactPhone, contactEmail, customerId, orderCode } = ticket;
  const canReadOrder = useCan("order.read");
  const canReadCustomer = useCan("customer.read");
  return (
    <Section title="Khách hàng">
      <p className="break-words">
        <b className="block font-medium">{contactName}</b>
        {contactPhone && (
          <a href={`tel:${contactPhone}`} className="block text-link hover:underline">
            {contactPhone}
          </a>
        )}
        {contactEmail}
      </p>
      {customerId && canReadCustomer ? (
        <Link href={`/admin/khach-hang/${customerId}`} className="mt-1 inline-block text-link hover:underline">
          Xem tài khoản
        </Link>
      ) : (
        <p className="mt-1 text-[13px] text-muted-foreground">{customerId ? "Có tài khoản" : "Khách vãng lai"}</p>
      )}
      {orderCode && (
        <p className="mt-2">
          {canReadOrder ? (
            <Link href={`/admin/don-hang/${orderCode}`} className="text-link hover:underline">
              Đơn {orderCode}
            </Link>
          ) : (
            `Đơn ${orderCode}`
          )}
        </p>
      )}
    </Section>
  );
}

/** Chỉ để hai người không cùng trả lời một khách. Ai có quyền vẫn trả lời được mọi yêu cầu. */
function Assignee({ ticket }: { ticket: AdminTicket }) {
  const { data: me } = useMe();
  const update = useUpdateTicket(ticket.code);
  const canChooseOthers = useCan("user.manage");
  const isMine = me !== undefined && ticket.assignedTo === me.id;
  return (
    <Section title="Người phụ trách">
      <p>{isMine ? "Bạn đang phụ trách" : (ticket.assigneeName ?? "Chưa ai nhận")}</p>
      <div className="mt-2">
        {isMine ? (
          <Button variant="plain" size="sm" disabled={update.isPending} onClick={() => update.mutate({ patch: { assignedTo: 0 }, done: "Đã bỏ nhận" })}>
            Bỏ nhận
          </Button>
        ) : (
          me && (
            <Button variant="outline" size="sm" disabled={update.isPending} onClick={() => update.mutate({ patch: { assignedTo: me.id }, done: "Bạn đã nhận yêu cầu này" })}>
              Tôi nhận
            </Button>
          )
        )}
      </div>
      {canChooseOthers && <StaffPicker ticket={ticket} isBusy={update.isPending} onPick={(assignedTo) => update.mutate({ patch: { assignedTo }, done: "Đã đổi người phụ trách" })} />}
    </Section>
  );
}

function StaffPicker({ ticket, isBusy, onPick }: { ticket: AdminTicket; isBusy: boolean; onPick: (id: number) => void }) {
  const staff = useStaff().data;
  const roles = useRoles().data;
  if (!staff || !roles) return null;
  const supportRoles = roles.filter(({ permissions }) => permissions.includes("support.handle")).map(({ id }) => id);
  const people = staff.filter(({ id, status, roleIds }) => id === ticket.assignedTo || (status === "ACTIVE" && roleIds.some((role) => supportRoles.includes(role))));
  return (
    <SelectField label="Giao cho" required className="mt-3" disabled={isBusy} value={ticket.assignedTo ?? 0} onChange={(event) => onPick(Number(event.target.value))}>
      <option value={0}>Chưa giao ai</option>
      {people.map(({ id, fullName }) => (
        <option key={id} value={id}>
          {fullName}
        </option>
      ))}
    </SelectField>
  );
}

function Closing({ ticket }: { ticket: AdminTicket }) {
  const update = useUpdateTicket(ticket.code);
  if (ticket.status === "CLOSED") {
    return (
      <Section title="Yêu cầu đã đóng" description="Khách không nhắn thêm vào đây được.">
        <Button variant="plain" size="sm" disabled={update.isPending} onClick={() => update.mutate({ patch: { status: "OPEN" }, done: "Đã mở lại" })}>
          Mở lại
        </Button>
      </Section>
    );
  }
  return (
    <Section title="Xong việc" description="Đóng rồi thì khách muốn hỏi thêm phải gửi yêu cầu mới.">
      {/* Kèm tin cuối đang thấy: khách vừa nhắn thêm thì backend không cho đóng, để tin đó không bị bỏ quên */}
      <Button variant="plain" size="sm" disabled={update.isPending} onClick={() => update.mutate({ patch: { status: "CLOSED", lastMessageId: ticket.messages.at(-1)?.id }, done: "Đã đóng yêu cầu" })}>
        Đóng yêu cầu
      </Button>
    </Section>
  );
}
