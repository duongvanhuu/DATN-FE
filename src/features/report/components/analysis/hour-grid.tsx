"use client";

import { Table } from "@/components/ui/table";
import type { OrderReport } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { useOrderReport } from "../../hooks";
import type { Range } from "../../period";
import { busiest, dayCount, hourCells, WEEKDAYS } from "../../series";
import { Panel } from "../panel";

/** Lưới thứ × giờ. Ô càng đậm càng nhiều đơn, số ghi sẵn trong ô nên không phải đoán theo màu. */
export function HourGrid({ range }: { range: Range }) {
  // Chưa đủ một tuần thì có thứ chưa tới, lưới gần trống mà câu "đông nhất là thứ nào" chỉ là may rủi
  if (dayCount(range) < 7) {
    return (
      <section aria-labelledby="gio-dat" className="rounded-lg bg-card p-4">
        <h2 id="gio-dat" className="font-medium">
          Khi nào khách đặt hàng
        </h2>
        <p className="mt-1 text-muted-foreground">Kỳ đang chọn ngắn hơn 7 ngày, chưa đủ để nói thứ nào, giờ nào đông khách. Chọn Tháng này hoặc dài hơn để xem.</p>
      </section>
    );
  }
  return <Grid range={range} />;
}

/** Tách riêng để kỳ ngắn khỏi tải báo cáo. */
function Grid({ range }: { range: Range }) {
  return (
    <Panel title="Khi nào khách đặt hàng" query={useOrderReport(range)} isEmpty={({ hours }) => hours.length === 0} empty="Chưa có đơn nào đặt trong khoảng này.">
      {({ hours }) => {
        const top = busiest(hours)!;
        return (
          <>
            <p className="mb-3 text-base font-medium text-balance">
              Đông nhất là {top.weekday} ({formatNumber(top.weekdayOrders)} đơn) và khung {top.hour}–{top.hour + 1} giờ ({formatNumber(top.hourOrders)} đơn).
            </p>
            {/* Màn hẹp gộp ba giờ một cột để thấy trọn ngày, không phải cuộn ngang mới tới giờ đông buổi tối */}
            <div className="lg:hidden">
              <Cells hours={hours} size={3} />
            </div>
            <div className="max-lg:hidden">
              <Cells hours={hours} size={1} />
            </div>
            <p className="mt-2 text-[13px] text-muted-foreground">
              Số đơn theo giờ đặt (giờ Việt Nam), bỏ đơn huỷ. Hàng ngang là giờ trong ngày<span className="lg:hidden">, mỗi ô gộp ba giờ</span>.
            </p>
          </>
        );
      }}
    </Panel>
  );
}

const SHORT_WEEKDAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function Cells({ hours, size }: { hours: OrderReport["hours"]; size: 1 | 3 }) {
  const orders = hourCells(hours, size);
  const max = Math.max(...orders.values());
  const starts = Array.from({ length: 24 / size }, (_, index) => index * size);
  return (
    <Table className="table-fixed border-separate! border-spacing-0.5 [&_td]:border-0 [&_td]:p-0 [&_th]:p-0 [&_th]:text-xs!">
      <thead>
        <tr>
          <th scope="col" className={size === 1 ? "w-18" : "w-7"}>
            <span className="sr-only">Thứ</span>
          </th>
          {starts.map((hour) => (
            <th scope="col" key={hour} className="text-center font-normal!">
              {size === 1 ? hour : `${hour}–${hour + size}`}
              <span className="sr-only"> giờ</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {WEEKDAYS.map((name, index) => (
          <tr key={name}>
            <th scope="row" className="text-left">
              {size === 1 ? (
                name
              ) : (
                <>
                  <span aria-hidden>{SHORT_WEEKDAYS[index]}</span>
                  <span className="sr-only">{name}</span>
                </>
              )}
            </th>
            {starts.map((hour) => {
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
  );
}
