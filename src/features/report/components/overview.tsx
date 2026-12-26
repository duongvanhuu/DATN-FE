"use client";

import type { ReactNode } from "react";

import { useCan } from "@/features/account/hooks";

import { usePeriod } from "../use-period";
import { LowStock } from "./low-stock";
import { PeriodPicker } from "./period-picker";
import { Results } from "./results";
import { TodoStrip } from "./todo-strip";
import { Trends } from "./trends";

/** Ba tầng theo ba câu hỏi của chủ shop: bây giờ phải làm gì, kỳ này ra sao, hàng hoá thế nào. */
/** @param heading khung tiêu đề của trang quản trị, nhận bộ chọn kỳ để đặt cạnh tiêu đề */
export function Overview({ heading }: { heading: (picker: ReactNode) => ReactNode }) {
  const period = usePeriod();
  const canSeeStock = useCan("inventory.read");
  return (
    <>
      {heading(<PeriodPicker {...period} />)}
      <div className="flex flex-col gap-3">
        <TodoStrip />
        <Results period={period} />
        {/* Một mặt cho cả chuyện hàng hoá: cái gì đang bán khác đi, cái gì sắp không còn để bán */}
        <div className="grid divide-y rounded-lg bg-card lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:divide-x lg:divide-y-0">
          <Trends period={period} limit={5} className={canSeeStock ? undefined : "lg:col-span-2"} />
          {canSeeStock && <LowStock />}
        </div>
      </div>
    </>
  );
}
