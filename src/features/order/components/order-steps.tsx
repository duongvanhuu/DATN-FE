import { cn } from "cn";
import { Check } from "lucide-react";

import type { Order } from "@/lib/api-types";

const DELIVERY = ["Đã đặt", "Xác nhận", "Đóng gói", "Đang giao", "Đã giao"];
const PICKUP = ["Đã đặt", "Xác nhận", "Chờ bạn tới lấy", "Đã lấy hàng"];

/** Đơn đang ở bước thứ mấy. Chờ thanh toán vẫn là bước đầu. */
const REACHED: Record<Order["status"], number> = { PENDING_PAYMENT: 0, PENDING: 0, CONFIRMED: 1, PACKED: 2, SHIPPING: 3, DELIVERED: 4, COMPLETED: 4, RETURNED: 4, CANCELLED: 0 };

export function OrderSteps({ status, isPickup }: { status: Order["status"]; isPickup: boolean }) {
  const steps = isPickup ? PICKUP : DELIVERY;
  const reached = Math.min(REACHED[status], steps.length - 1);
  return (
    <ol aria-label="Các bước của đơn" className="mt-4 flex text-center text-[13px]">
      {steps.map((label, i) => (
        <li key={label} aria-current={i === reached ? "step" : undefined} className="relative flex-1">
          {i > 0 && <span aria-hidden="true" className={cn("absolute top-[11px] right-1/2 h-0.5 w-full", i <= reached ? "bg-primary" : "bg-[#c9d1cd]")} />}
          <span
            aria-hidden="true"
            className={cn(
              "relative z-1 mx-auto mb-1.5 flex size-6 items-center justify-center rounded-full border-2 text-xs",
              i <= reached ? "border-primary bg-primary text-white" : "border-[#c9d1cd] bg-card text-muted-foreground",
            )}
          >
            {i <= reached ? <Check size={13} strokeWidth={3.4} /> : i + 1}
          </span>
          {label}
        </li>
      ))}
    </ol>
  );
}
