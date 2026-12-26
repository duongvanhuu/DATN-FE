"use client";

import type { ReactNode } from "react";

import { useCan } from "@/features/account/hooks";

import { usePeriod } from "../use-period";
import { LowStock } from "./low-stock";
import { PeriodPicker } from "./period-picker";
import { Results } from "./results";
import { TodoStrip } from "./todo-strip";
import { TopProducts } from "./top-products";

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
        <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <TopProducts range={period.range} />
          {canSeeStock && <LowStock />}
        </div>
      </div>
    </>
  );
}
