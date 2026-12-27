// Phần tính toán của biểu đồ kết quả: khoảng cách giữa các điểm, ghép số của hai kỳ, và câu kết luận dưới các con số
import type { DashboardSummary } from "@/lib/api-types";
import { formatMoney, formatNumber, formatPercent, vietnamDay } from "@/lib/format";

import { addDays, type Compare, describeRange, type Preset, type Range } from "./period";

export type Interval = "day" | "week" | "month";

const dayNumber = (day: string) => Date.parse(day) / 86_400_000;
const monthNumber = (day: string) => Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7));
export const dayCount = ({ from, to }: Range) => dayNumber(to) - dayNumber(from) + 1;

/** Mỗi điểm một ngày tới khoảng 45 ngày, một tuần tới khoảng 6 tháng, dài hơn thì một tháng: để cột không mảnh như sợi tóc. */
export function pointInterval(range: Range): Interval {
  const days = dayCount(range);
  return days <= 45 ? "day" : days <= 186 ? "week" : "month";
}

/** Ngày đầu và ngày cuối của kỳ so sánh theo giờ Việt Nam. `previousTo` không tính vào kỳ. */
export const previousRange = ({ previousFrom, previousTo }: { previousFrom: string; previousTo: string }): Range => ({
  from: vietnamDay(new Date(previousFrom)),
  to: vietnamDay(new Date(Date.parse(previousTo) - 1)),
});

export type Totals = { orders: number; netRevenue: number; profit: number };

/**
 * Cộng các dòng báo cáo (mỗi dòng một ngày `2026-12-25` hoặc một tháng `2026-12`) vào các điểm của biểu đồ.
 * Ghép theo thứ tự như backend: ngày thứ n của kỳ so sánh đứng ở ngày thứ n của kỳ này, phần thừa dồn vào điểm cuối.
 * @param starts ngày đầu của từng điểm
 * @param sourceFrom ngày đầu của kỳ mà các dòng thuộc về
 */
export function bucket(starts: string[], rows: { key: string | null; orders: number; netRevenue: number; profit: number | null }[], interval: Interval, sourceFrom: string): Totals[] {
  const totals = starts.map(() => ({ orders: 0, netRevenue: 0, profit: 0 }));
  for (const row of rows) {
    if (!row.key || starts.length === 0) continue;
    let index: number;
    if (interval === "month") {
      index = monthNumber(row.key) - monthNumber(sourceFrom);
    } else {
      const day = addDays(starts[0], dayNumber(row.key) - dayNumber(sourceFrom));
      index = starts.findLastIndex((start) => start <= day);
    }
    const total = totals[Math.min(Math.max(index, 0), starts.length - 1)];
    total.orders += row.orders;
    total.netRevenue += row.netRevenue;
    total.profit += row.profit ?? 0;
  }
  return totals;
}

const PREVIOUS_NAMES: Record<Preset, string> = {
  "hom-nay": "hôm qua cùng giờ",
  "tuan-nay": "cùng những ngày tuần trước",
  "thang-nay": "cùng những ngày tháng trước",
  "quy-nay": "cùng những ngày quý trước",
  "nam-nay": "cùng những ngày năm trước",
};

/** Gọi tên thứ đang đem ra so, để đặt sau chữ "so với". */
export const comparisonName = (preset: Preset | null, compare: Compare) => (compare === "nam-truoc" ? "cùng kỳ năm trước" : preset ? PREVIOUS_NAMES[preset] : "kỳ trước");

export type MetricKey = "revenue" | "orders" | "average" | "profit";

/** "tăng 26,8%", hoặc "tăng 120.000đ" khi kỳ so sánh bằng 0 hay âm nên không có phần trăm. */
function moved({ value, previous, changePercent }: DashboardSummary["netRevenue"], format: (n: number) => string) {
  return `${value > previous ? "tăng" : "giảm"} ${changePercent === null ? format(Math.abs(value - previous)) : formatPercent(Math.abs(changePercent))}`;
}

/** Một câu trả lời "thay đổi ra sao và do đâu", tính từ chính bốn con số đang hiện. */
export function conclusion(key: MetricKey, summary: DashboardSummary, than: string): string {
  const { netRevenue: revenue, deliveredOrders: orders, averageOrderValue: average, grossProfit: profit } = summary;
  if (orders.previous === 0 && revenue.previous === 0) return `Chưa có đơn nào ở ${than} để so.`;
  if (key === "profit" && profit) {
    if (profit.value === profit.previous) return `Lãi gộp bằng ${than}.`;
    const also = revenue.value === revenue.previous ? "còn doanh thu không đổi" : `còn doanh thu ${moved(revenue, formatMoney)}`;
    return `Lãi gộp ${moved(profit, formatMoney)} so với ${than}, ${also}.`;
  }
  if (key === "orders") {
    if (orders.value === orders.previous) return `Số đơn đã giao bằng ${than}.`;
    const more = orders.value > orders.previous ? "thêm" : "bớt";
    return `Số đơn đã giao ${moved(orders, formatNumber)} (${more} ${formatNumber(Math.abs(orders.value - orders.previous))} đơn) so với ${than}.`;
  }
  if (key === "average") {
    if (average.value === average.previous) return `Trung bình một đơn bằng ${than}.`;
    const more = average.value > average.previous ? "thêm" : "bớt";
    return `Trung bình một đơn ${moved(average, formatMoney)} (${more} ${formatMoney(Math.abs(average.value - average.previous))}) so với ${than}.`;
  }
  if (revenue.value === revenue.previous) return `Doanh thu bằng ${than}.`;
  const head = `Doanh thu ${moved(revenue, formatMoney)} so với ${than}`;
  if (orders.value === 0 || orders.previous === 0) return `${head}.`;

  // Doanh thu = số đơn × trung bình đơn. Tách phần đổi ra hai nguyên nhân, xem cái nào đẩy mạnh hơn theo hướng đang đổi
  const direction = Math.sign(revenue.value - revenue.previous);
  const byOrders = (orders.value - orders.previous) * average.previous * direction;
  const byValue = (average.value - average.previous) * orders.value * direction;
  const count = `${orders.value > orders.previous ? "thêm" : "bớt"} ${formatNumber(Math.abs(orders.value - orders.previous))} đơn`;
  const size = `mỗi đơn ${average.value > average.previous ? "lớn" : "nhỏ"} hơn ${formatMoney(Math.abs(average.value - average.previous))}`;
  // Nguyên nhân phụ góp từ một phần tư mức thay đổi trở lên thì không được bỏ qua
  if (Math.min(byOrders, byValue) >= Math.abs(revenue.value - revenue.previous) / 4) return `${head}, do cả hai: ${count} và ${size}.`;
  const [main, other, otherEffect] = byOrders >= byValue ? [count, size, byValue] : [size, count, byOrders];
  return `${head}, chủ yếu do ${main}${otherEffect < 0 ? `, dù ${other}` : ""}.`;
}

/** Phần trăm tăng giảm, một số lẻ. `null` khi số để so bằng 0 hay âm, như backend. */
export const percentChange = (value: number, previous: number) => (previous > 0 ? Math.round(((value - previous) / previous) * 1000) / 10 : null);

/** Dòng thêm được nhiều tiền nhất và dòng mất nhiều nhất so với kỳ so sánh. `null` khi không dòng nào đi theo chiều đó. */
export function movers<Row extends { netRevenue: number; previousNetRevenue: number }>(rows: Row[]) {
  const gain = (row: Row) => row.netRevenue - row.previousNetRevenue;
  const furthest = (sign: 1 | -1) => rows.reduce<Row | null>((best, row) => (gain(row) * sign > (best ? gain(best) * sign : 0) ? row : best), null);
  return { up: furthest(1), down: furthest(-1) };
}

/** Hai tỷ lệ cách nhau mấy điểm phần trăm, một số lẻ. `null` khi một bên không có. */
export const pointChange = (percent: number | null, previous: number | null) => (percent === null || previous === null ? null : Math.round((percent - previous) * 10) / 10);

export const WEEKDAYS = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"];

/** Thứ và giờ có nhiều đơn đặt nhất, tính riêng từng chiều. `null` khi không có đơn. */
export function busiest(hours: { weekday: number; hour: number; orders: number }[]) {
  if (hours.length === 0) return null;
  const sumBy = (key: "weekday" | "hour") => {
    const sums = new Map<number, number>();
    for (const cell of hours) sums.set(cell[key], (sums.get(cell[key]) ?? 0) + cell.orders);
    return [...sums].reduce((best, next) => (next[1] > best[1] ? next : best));
  };
  const [weekday, weekdayOrders] = sumBy("weekday");
  const [hour, hourOrders] = sumBy("hour");
  return { weekday: WEEKDAYS[weekday - 1], weekdayOrders, hour, hourOrders };
}

/** Cộng số đơn của `size` giờ liền nhau vào một ô, khoá là `thứ-giờ bắt đầu`. Màn hẹp không đủ chỗ cho 24 cột. */
export function hourCells(hours: { weekday: number; hour: number; orders: number }[], size: number) {
  const cells = new Map<string, number>();
  for (const { weekday, hour, orders } of hours) {
    const key = `${weekday}-${hour - (hour % size)}`;
    cells.set(key, (cells.get(key) ?? 0) + orders);
  }
  return cells;
}

export type Unit = "week" | "month" | "quarter" | "year";

const mondayOf = (day: string) => addDays(day, -((new Date(day).getUTCDay() + 6) % 7));
/** Ngày đầu của tháng cách tháng chứa `day` một số tháng. */
const monthStart = (year: number, monthIndex: number) => new Date(Date.UTC(year, monthIndex, 1)).toISOString().slice(0, 10);

/** Một ngày nằm trong đoạn mà dòng báo cáo nói tới: `2026-W40`, `2026-10`, `2026-Q4`, `2026`. */
export function keyDay(key: string, unit: Unit): string {
  const year = Number(key.slice(0, 4));
  // Ngày 4/1 luôn nằm trong tuần 1 theo ISO, cách đánh số tuần của backend
  if (unit === "week") return addDays(mondayOf(`${year}-01-04`), (Number(key.slice(6)) - 1) * 7);
  if (unit === "month") return `${key}-01`;
  if (unit === "quarter") return monthStart(year, (Number(key.slice(6)) - 1) * 3);
  return `${key}-01-01`;
}

/**
 * Những ngày thật sự được cộng vào cột chứa `day`. Cột chưa trọn là khi khoảng đang xem cắt mất một phần, hoặc đoạn đó chưa trôi
 * qua hết (tính cả hôm nay, vì hôm nay còn đang bán).
 */
export function bucketSpan(day: string, unit: Unit, range: Range, today: string) {
  const year = Number(day.slice(0, 4));
  const month = Number(day.slice(5, 7)) - 1;
  const months = unit === "month" ? 1 : unit === "quarter" ? 3 : 12;
  const first = unit === "week" ? mondayOf(day) : monthStart(year, month - (month % months));
  const last = unit === "week" ? addDays(first, 6) : addDays(monthStart(year, month - (month % months) + months), -1);
  const from = first < range.from ? range.from : first;
  const to = last > range.to ? range.to : last;
  return { from, to, isPartial: from > first || to < last || last >= today };
}

/** Ghi kèm cột chưa trọn, `undefined` là cột trọn. */
export function partialNote(day: string, unit: Unit, range: Range, today: string) {
  const span = bucketSpan(day, unit, range, today);
  return span.isPartial ? `Chưa trọn: ${describeRange(span)}` : undefined;
}
