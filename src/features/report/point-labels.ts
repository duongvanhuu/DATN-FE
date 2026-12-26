import { formatDate } from "@/lib/format";

import type { Interval } from "./series";

/** 2026-12-25 → 25/12. Theo tháng thì 12/26. */
export function pointLabels(day: string, interval: Interval) {
  const [year, month, date] = day.split("-");
  if (interval === "month") return { tick: `${month}/${year.slice(2)}`, label: `Tháng ${month}/${year}` };
  return { tick: `${date}/${month}`, label: interval === "week" ? `Tuần từ ${formatDate(day)}` : formatDate(day) };
}

export const UNITS: Record<Interval, string> = { day: "Ngày", week: "Tuần", month: "Tháng" };
