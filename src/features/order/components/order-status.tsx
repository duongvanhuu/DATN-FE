import { cn } from "cn";

import { ORDER_STATUS, type OrderStatus as Status } from "../labels";

/** Vàng là đang chờ cửa hàng làm, viền là đang chờ khách hoặc bên giao, xanh đặc là xong. Luôn có chữ, không chỉ dựa vào màu. */
const STYLE: Record<Status, string> = {
  PENDING_PAYMENT: "border-input bg-card",
  PENDING: "border-highlight-dark bg-highlight",
  CONFIRMED: "border-highlight-dark bg-highlight",
  PACKED: "border-highlight-dark bg-highlight",
  SHIPPING: "border-link bg-card text-link",
  DELIVERED: "border-primary bg-primary text-white",
  COMPLETED: "border-primary bg-primary text-white",
  CANCELLED: "border-transparent bg-muted text-muted-foreground line-through",
  RETURNED: "border-transparent bg-muted text-muted-foreground",
};

export const OrderStatus = ({ status }: { status: Status }) => (
  <span className={cn("inline-block rounded-sm border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", STYLE[status])}>{ORDER_STATUS[status]}</span>
);
