"use client";

import { Table } from "@/components/ui/table";
import { formatNumber } from "@/lib/format";

import { useOrderReport } from "../../hooks";
import type { Range } from "../../period";
import { busiest, WEEKDAYS } from "../../series";
import { Panel } from "../panel";

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

/** Lưới thứ × giờ. Ô càng đậm càng nhiều đơn, số ghi sẵn trong ô nên không phải đoán theo màu. */
export function HourGrid({ range }: { range: Range }) {
  return (
    <Panel title="Khi nào khách đặt hàng" query={useOrderReport(range)} isEmpty={({ hours }) => hours.length === 0} empty="Chưa có đơn nào đặt trong khoảng này.">
      {({ hours }) => {
        const top = busiest(hours)!;
        const max = Math.max(...hours.map((cell) => cell.orders));
        const orders = new Map(hours.map((cell) => [`${cell.weekday}-${cell.hour}`, cell.orders]));
        return (
          <>
            <p className="mb-3 text-base font-medium text-balance">
              Đông nhất là {top.weekday} ({formatNumber(top.weekdayOrders)} đơn) và khung {top.hour}–{top.hour + 1} giờ ({formatNumber(top.hourOrders)} đơn).
            </p>
            <Table className="table-fixed border-separate! border-spacing-0.5 [&_td]:border-0 [&_td]:p-0 [&_th]:p-0 [&_th]:text-xs! max-lg:w-[720px]">
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 w-18 bg-card">
                    <span className="sr-only">Thứ</span>
                  </th>
                  {HOURS.map((hour) => (
                    <th scope="col" key={hour} className="text-center font-normal!">
                      {hour}
                      <span className="sr-only"> giờ</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {WEEKDAYS.map((name, index) => (
                  <tr key={name}>
                    <th scope="row" className="sticky left-0 bg-card text-left">
                      {name}
                    </th>
                    {HOURS.map((hour) => {
                      const count = orders.get(`${index + 1}-${hour}`) ?? 0;
                      const ratio = count / max;
                      // Chữ đậm đọc được trên nền pha tới 62%, chữ trắng từ 85%. Bỏ khoảng giữa vì ở đó chữ nào cũng mờ
                      const isDark = ratio > 0.7;
                      const share = Math.round(isDark ? 85 + ((ratio - 0.7) / 0.3) * 15 : 8 + (ratio / 0.7) * 54);
                      return (
                        <td
                          key={hour}
                          className="h-7 rounded-sm text-center text-xs"
                          style={{ background: count ? `color-mix(in srgb, var(--primary) ${share}%, var(--card))` : "var(--muted)", color: isDark ? "#ffffff" : undefined }}
                        >
                          {count || <span className="sr-only">0</span>}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="mt-2 text-[13px] text-muted-foreground">Số đơn theo giờ đặt (giờ Việt Nam), bỏ đơn huỷ. Hàng ngang là giờ trong ngày.</p>
          </>
        );
      }}
    </Panel>
  );
}
