const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const dateTime = new Intl.DateTimeFormat("vi-VN", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Asia/Ho_Chi_Minh",
});

/** 157000 → 157.000 ₫ */
export const formatMoney = (amount: number) => money.format(amount);

/** Backend trả giờ UTC, luôn hiện theo giờ Việt Nam. */
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));
