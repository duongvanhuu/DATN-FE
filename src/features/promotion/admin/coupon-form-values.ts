import { z } from "zod";

import { parseCount } from "@/features/inventory/admin/stock-doc";
import type { Coupon, CouponInput } from "@/lib/api-types";
import { formatNumber, fromVietnamTime, toVietnamTime } from "@/lib/format";

/** Số để nguyên chữ người ta gõ, "50.000" cũng được. Ô không bắt buộc bỏ trống là không giới hạn. */
const optionalCount = z
  .string()
  .refine((text) => !text.trim() || Boolean(parseCount(text)), "Phải là số nguyên lớn hơn 0")
  .transform((text) => parseCount(text));

export const couponSchema = z
  .object({
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9_-]{3,30}$/, "3 tới 30 ký tự: chữ không dấu, số, gạch ngang, gạch dưới"),
    name: z.string().trim().min(1, "Đặt tên để nhân viên nhận ra").max(150, "Dài quá 150 ký tự"),
    discountType: z.enum(["PERCENT", "FIXED", "FREE_SHIPPING"]),
    discountValue: z.string(),
    maxDiscount: optionalCount,
    minOrderAmount: optionalCount,
    usageLimit: optionalCount,
    perUserLimit: optionalCount,
    customerGroupId: z.number(),
    firstOrderOnly: z.boolean(),
    isPublic: z.boolean(),
    isActive: z.boolean(),
    startsAt: z.string().min(1, "Chọn lúc bắt đầu"),
    endsAt: z.string().min(1, "Chọn lúc kết thúc"),
    categoryIds: z.array(z.number()),
    productIds: z.array(z.number()),
  })
  .superRefine(({ discountType, discountValue, startsAt, endsAt }, ctx) => {
    const value = parseCount(discountValue) ?? 0;
    if (discountType === "PERCENT" && (value < 1 || value > 100)) ctx.addIssue({ code: "custom", path: ["discountValue"], message: "Từ 1 tới 100" });
    if (discountType === "FIXED" && value < 1) ctx.addIssue({ code: "custom", path: ["discountValue"], message: "Nhập số tiền giảm" });
    // Cùng dạng "2026-12-31T08:00" nên so chữ cũng là so thời gian
    if (startsAt && endsAt && endsAt <= startsAt) ctx.addIssue({ code: "custom", path: ["endsAt"], message: "Phải sau lúc bắt đầu" });
  })
  .transform(
    ({ discountValue, maxDiscount, minOrderAmount, customerGroupId, startsAt, endsAt, ...rest }): CouponInput => ({
      ...rest,
      discountValue: rest.discountType === "FREE_SHIPPING" ? 0 : (parseCount(discountValue) ?? 0),
      maxDiscount: rest.discountType === "FIXED" ? null : maxDiscount,
      minOrderAmount: minOrderAmount ?? 0,
      customerGroupId: customerGroupId || null,
      startsAt: fromVietnamTime(startsAt),
      endsAt: fromVietnamTime(endsAt),
    }),
  );

export type CouponValues = z.input<typeof couponSchema>;

const countText = (value: number | null) => (value ? formatNumber(value) : "");

/** @param now lúc mở form, mã mới bắt đầu ngay và chạy 30 ngày */
export function toValues(coupon: Coupon | null, now: Date): CouponValues {
  if (coupon) {
    const { code, name, discountType, discountValue, maxDiscount, minOrderAmount, usageLimit, perUserLimit, customerGroupId, firstOrderOnly, isPublic, isActive, startsAt, endsAt, categoryIds, productIds } = coupon;
    return {
      code,
      name,
      discountType,
      discountValue: countText(discountValue),
      maxDiscount: countText(maxDiscount),
      minOrderAmount: countText(minOrderAmount),
      usageLimit: countText(usageLimit),
      perUserLimit: countText(perUserLimit),
      customerGroupId: customerGroupId ?? 0,
      firstOrderOnly,
      isPublic,
      isActive,
      startsAt: toVietnamTime(new Date(startsAt)),
      endsAt: toVietnamTime(new Date(endsAt)),
      categoryIds,
      productIds,
    };
  }
  const lastDay = toVietnamTime(new Date(now.getTime() + 30 * 86_400_000)).slice(0, 10);
  return {
    code: "",
    name: "",
    discountType: "PERCENT",
    discountValue: "",
    maxDiscount: "",
    minOrderAmount: "",
    usageLimit: "",
    perUserLimit: "1",
    customerGroupId: 0,
    firstOrderOnly: false,
    isPublic: false,
    isActive: true,
    startsAt: toVietnamTime(now),
    endsAt: `${lastDay}T23:59`,
    categoryIds: [],
    productIds: [],
  };
}

/** Bỏ hai trường chỉ để đọc, còn lại giữ nguyên để gửi lại. */
export function toInput(coupon: Coupon): CouponInput {
  const { id: _id, usedCount: _usedCount, ...input } = coupon;
  return input;
}

/** Ô giờ chỉ có tới phút. Giờ không ai sửa thì gửi lại đúng giờ cũ, không thì mã lệch vài giây và nhật ký ghi là có đổi. */
export function keepSeconds(input: CouponInput, coupon: Coupon | null): CouponInput {
  if (!coupon) return input;
  const keep = (typed: string, saved: string) => (toVietnamTime(new Date(typed)) === toVietnamTime(new Date(saved)) ? saved : typed);
  return { ...input, startsAt: keep(input.startsAt, coupon.startsAt), endsAt: keep(input.endsAt, coupon.endsAt) };
}

export type CouponState = "OFF" | "ENDED" | "UPCOMING" | "USED_UP" | "RUNNING";

export const COUPON_STATE: Record<CouponState, string> = { OFF: "Đã tắt", ENDED: "Hết hạn", UPCOMING: "Chưa tới ngày", USED_UP: "Hết lượt", RUNNING: "Đang chạy" };

/** Database không lưu trạng thái, nên tính từ ngày và lượt dùng, cùng cách với backend. */
export function couponState({ isActive, startsAt, endsAt, usageLimit, usedCount }: Pick<Coupon, "isActive" | "startsAt" | "endsAt" | "usageLimit" | "usedCount">, now: number): CouponState {
  if (!isActive) return "OFF";
  if (new Date(endsAt).getTime() <= now) return "ENDED";
  if (new Date(startsAt).getTime() > now) return "UPCOMING";
  return usageLimit !== null && usedCount >= usageLimit ? "USED_UP" : "RUNNING";
}
