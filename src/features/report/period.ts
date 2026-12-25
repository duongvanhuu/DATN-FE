import { formatDate } from "@/lib/format";

/** Hai đầu đều tính, dạng `2026-12-25`, giờ Việt Nam. */
export type Range = { from: string; to: string };

export const PRESETS = { "hom-nay": "Hôm nay", "7-ngay": "7 ngày", "30-ngay": "30 ngày", "thang-nay": "Tháng này", "thang-truoc": "Tháng trước" } as const;
export type Preset = keyof typeof PRESETS;

const DAY = 86_400_000;
const MAX_DAYS = 366;
// Kiểu ngày của Canada đúng là dạng 2026-12-25
const isoDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

export const todayInVietnam = (now = new Date()) => isoDay.format(now);

export const addDays = (day: string, days: number) => new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);

export function presetRange(preset: Preset, today: string): Range {
  const monthStart = `${today.slice(0, 7)}-01`;
  switch (preset) {
    case "hom-nay":
      return { from: today, to: today };
    case "7-ngay":
      return { from: addDays(today, -6), to: today };
    case "30-ngay":
      return { from: addDays(today, -29), to: today };
    case "thang-nay":
      return { from: monthStart, to: today };
    case "thang-truoc": {
      const lastDay = addDays(monthStart, -1);
      return { from: `${lastDay.slice(0, 7)}-01`, to: lastDay };
    }
  }
}

/** Vì sao không xem được khoảng này, `null` là xem được. Cùng luật với backend. */
export function rangeProblem({ from, to }: Range, today: string): string | null {
  if (Number.isNaN(Date.parse(from)) || Number.isNaN(Date.parse(to))) return "Chọn cả ngày đầu và ngày cuối";
  if (from < "2000-01-01") return "Năm phải từ 2000 trở đi";
  if (to > today) return "Ngày cuối chưa tới";
  if (to < from) return "Ngày cuối phải từ ngày đầu trở đi";
  if (addDays(from, MAX_DAYS) <= to) return `Chọn tối đa ${MAX_DAYS} ngày`;
  return null;
}

export const describeRange = ({ from, to }: Range) => (from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`);

const timeOfDay = new Intl.DateTimeFormat("vi-VN", { timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

/** Kỳ này còn đang chạy thì kỳ trước cũng chỉ tính tới cùng giờ, phải nói ra để người xem khỏi thắc mắc số nhỏ. */
export function describePrevious({ previousFrom, previousTo }: { previousFrom: string; previousTo: string }, isRunning: boolean) {
  // `previousTo` không tính vào kỳ, thường là 0 giờ của ngày kế tiếp
  const lastMoment = new Date(Date.parse(previousTo) - 1);
  const days = describeRange({ from: isoDay.format(new Date(previousFrom)), to: isoDay.format(lastMoment) });
  return isRunning ? `${days}, tính tới ${timeOfDay.format(lastMoment)} cho bằng hôm nay` : days;
}
