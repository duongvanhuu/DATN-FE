"use client";

import { useCan } from "@/features/account/hooks";

import { usePeriod } from "../use-period";
import { LowStock } from "./low-stock";
import { PaymentShares } from "./payment-shares";
import { PeriodPicker } from "./period-picker";
import { RevenueChart } from "./revenue-chart";
import { SummaryTiles } from "./summary-tiles";
import { TodoStrip } from "./todo-strip";
import { TopProducts } from "./top-products";

export function Overview() {
  const period = usePeriod();
  const canSeeStock = useCan("inventory.read");
  const { range, today } = period;
  // Một ngày thì đường chỉ còn một điểm, bốn ô số ở trên đã nói đủ
  const hasChart = range.from !== range.to;
  return (
    <div className="flex flex-col gap-3">
      <TodoStrip />
      <PeriodPicker {...period} />
      <SummaryTiles range={range} today={today} />
      <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        {hasChart && <RevenueChart range={range} />}
        <PaymentShares range={range} className={hasChart ? undefined : "lg:order-1 lg:col-span-2"} />
        <TopProducts range={range} />
        {canSeeStock && <LowStock />}
      </div>
    </div>
  );
}
