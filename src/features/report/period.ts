import { formatDate, vietnamDay } from "@/lib/format";

/** Hai đầu đều tính, dạng `2026-12-25`, giờ Việt Nam. */
export type Range = { from: string; to: string };

export const PRESETS = { "hom-nay": "Hôm nay", "tuan-nay": "Tuần này", "thang-nay": "Tháng này", "quy-nay": "Quý này", "nam-nay": "Năm nay" } as const;
export type Preset = keyof typeof PRESETS;

/** Tên trên URL của thứ đem ra so. `ky-truoc` là kỳ liền trước theo lịch, `nam-truoc` là cùng những ngày năm trước. */
export const COMPARES = { "ky-truoc": "So với kỳ trước", "nam-truoc": "So với cùng kỳ năm trước" } as const;
export type Compare = keyof typeof COMPARES;
export const compareParam = (compare: Compare): "PREVIOUS" | "LAST_YEAR" => (compare === "nam-truoc" ? "LAST_YEAR" : "PREVIOUS");

const DAY = 86_400_000;
const MAX_DAYS = 1100;
export const addDays = (day: string, days: number) => new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);

export function presetRange(preset: Preset, today: string): Range {
  const year = today.slice(0, 4);
  switch (preset) {
    case "hom-nay":
      return { from: today, to: today };
    case "tuan-nay":
      // getUTCDay: Chủ nhật là 0, mà tuần ở đây bắt đầu từ thứ Hai
      return { from: addDays(today, -((new Date(today).getUTCDay() + 6) % 7)), to: today };
    case "thang-nay":
      return { from: `${today.slice(0, 7)}-01`, to: today };
    case "quy-nay": {
      const firstMonth = Math.floor((Number(today.slice(5, 7)) - 1) / 3) * 3 + 1;
      return { from: `${year}-${String(firstMonth).padStart(2, "0")}-01`, to: today };
    }
    case "nam-nay":
      return { from: `${year}-01-01`, to: today };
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

const dayCountOf = ({ from, to }: Range) => (Date.parse(to) - Date.parse(from)) / DAY + 1;

/** Dài hơn một năm thì "cùng kỳ năm trước" chồng lên chính khoảng đang xem, phần trăm ra con số vô nghĩa. */
const overlapsLastYear = (range: Range) => dayCountOf(range) > 366;

/**
 * Xem từ 1/1 tới quá quý một thì "kỳ trước" cũng là những ngày ấy của năm trước (backend so theo lịch).
 * Trong quý một thì không: lúc đó kỳ trước là tháng hay quý trước.
 */
const bothAreLastYear = ({ from, to }: Range) => from.endsWith("-01-01") && to.slice(0, 4) === from.slice(0, 4) && to.slice(5, 7) > "03";

/** Các lựa chọn so sánh có nghĩa cho khoảng này. Hai lựa chọn trùng nhau thì chỉ đưa ra một. */
export function compareOptions(range: Range) {
  const all = (Object.keys(COMPARES) as Compare[]).map((value) => ({ value, label: COMPARES[value], isDisabled: value === "nam-truoc" && overlapsLastYear(range) }));
  return bothAreLastYear(range) ? all.filter(({ value }) => value === "nam-truoc") : all;
}

/** Thứ thật sự đem ra so: cái ghi trên URL nếu chọn được, không thì cái còn lại. */
export function resolveCompare(range: Range, wanted: Compare): Compare {
  const usable = compareOptions(range).filter(({ isDisabled }) => !isDisabled);
  return usable.some(({ value }) => value === wanted) ? wanted : usable[0].value;
}

/** Vẽ từng ngày tối đa một quý: dài hơn thì mỗi cột chỉ còn một, hai điểm ảnh. */
export const tooLongForDays = (range: Range) => dayCountOf(range) > 92;

export const describeRange = ({ from, to }: Range) => (from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`);

const timeOfDay = new Intl.DateTimeFormat("vi-VN", { timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

/** Kỳ này còn đang chạy thì kỳ trước cũng chỉ tính tới cùng giờ, phải nói ra để người xem khỏi thắc mắc số nhỏ. */
export function describePrevious({ previousFrom, previousTo }: { previousFrom: string; previousTo: string }, isRunning: boolean) {
  // `previousTo` không tính vào kỳ, thường là 0 giờ của ngày kế tiếp
  const lastMoment = new Date(Date.parse(previousTo) - 1);
  const days = describeRange({ from: vietnamDay(new Date(previousFrom)), to: vietnamDay(lastMoment) });
  return isRunning ? `${days}, tính tới ${timeOfDay.format(lastMoment)} cho bằng hôm nay` : days;
}
