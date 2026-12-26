import { cn } from "cn";

import { TICKET_STATUS, type TicketStatus } from "../support";

/** Cùng quy ước màu với `OrderStatus`: vàng là đang chờ cửa hàng. */
const STYLE: Record<TicketStatus, string> = {
  OPEN: "border-highlight-dark bg-highlight",
  ANSWERED: "border-primary bg-primary text-white",
  CLOSED: "border-transparent bg-muted text-muted-foreground",
};

export const TicketBadge = ({ status }: { status: TicketStatus }) => (
  <span className={cn("inline-block rounded-sm border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", STYLE[status])}>{TICKET_STATUS[status]}</span>
);
