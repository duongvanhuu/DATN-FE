import { cn } from "cn";

import { Photos } from "@/components/ui/photos";
import type { TicketMessage } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";

/** Cả cuộc trao đổi, cũ ở trên. Tin của cửa hàng có nền xanh nhạt, dù người đang xem là khách hay nhân viên. */
export function TicketMessages({ messages }: { messages: TicketMessage[] }) {
  return (
    <ol aria-label="Nội dung trao đổi" className="divide-y overflow-hidden rounded-lg bg-card">
      {messages.map(({ id, isStaff, senderName, content, attachmentUrls, createdAt }) => (
        <li key={id} className={cn("px-4 py-3.5 md:px-5", isStaff && "bg-primary-soft")}>
          <p className="flex flex-wrap items-baseline justify-between gap-x-3">
            <b className={cn(isStaff && "text-primary-dark")}>{senderName}</b>
            <time dateTime={createdAt} className="text-[13px] text-muted-foreground tabular-nums">
              {formatDateTime(createdAt)}
            </time>
          </p>
          <p className="mt-1 break-words whitespace-pre-line">{content}</p>
          <Photos urls={attachmentUrls} />
        </li>
      ))}
    </ol>
  );
}
