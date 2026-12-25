import { cn } from "cn";

import type { StockDoc } from "@/lib/api-types";

import { DOC_STATUS } from "../stock-doc";

const STYLE: Record<StockDoc["status"], string> = {
  DRAFT: "border-input bg-card",
  COMPLETED: "border-primary bg-primary text-white",
  CANCELLED: "border-transparent bg-muted text-muted-foreground line-through",
};

export const DocStatus = ({ status }: { status: StockDoc["status"] }) => (
  <span className={cn("rounded-sm border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", STYLE[status])}>{DOC_STATUS[status]}</span>
);
