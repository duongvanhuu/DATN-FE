const number = new Intl.NumberFormat("vi-VN");
const compact = new Intl.NumberFormat("vi-VN", { notation: "compact", maximumFractionDigits: 1 });
const rating = new Intl.NumberFormat("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const dateTime = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Asia/Ho_Chi_Minh",
});

const date = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Ho_Chi_Minh",
});

/** 157000 → 157.000đ */
export const formatMoney = (amount: number) => `${number.format(amount)}đ`;

/** 12400 → 12.400 */
export const formatNumber = (value: number) => number.format(value);

/** 1530 → 1,5k. Dùng cho số lượt bán trên thẻ hàng, chỗ hẹp. */
export const formatCompact = (value: number) => compact.format(value).replace(/\s?N$/, "k").replace(/\s/g, " ");

/** 4.9 → 4,9 */
export const formatRating = (value: number) => rating.format(value);

/** Backend trả giờ UTC, luôn hiện theo giờ Việt Nam. */
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));

/** 25/12/2026 */
export const formatDate = (iso: string) => date.format(new Date(iso));

/** Phần trăm giảm so với giá gạch, làm tròn xuống để không quảng cáo quá mức giảm thật. */
export const discountPercent = (price: number, compareAtPrice: number | null) =>
  compareAtPrice && compareAtPrice > price ? Math.floor(((compareAtPrice - price) / compareAtPrice) * 100) : 0;

/** 58.3 → 58,3% */
export const formatPercent = (value: number) => `${number.format(value)}%`;

// Kiểu ngày của Canada đúng là dạng 2026-12-25
const isoDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

/** Ngày ở Việt Nam vào lúc đó, dạng `2026-12-25` như API nhận. */
export const vietnamDay = (time: Date) => isoDay.format(time);

export const todayInVietnam = () => vietnamDay(new Date());
