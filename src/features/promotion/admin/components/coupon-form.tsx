"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ComponentProps, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, SelectField, TextField } from "@/components/ui/text-field";
import { useCustomerGroups } from "@/features/account/admin/hooks";
import { Section } from "@/features/account/components/section";
import type { Coupon, CouponInput } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { couponSchema, type CouponValues, keepSeconds, toValues } from "../coupon-form-values";
import { saveCoupon, useRefreshCoupons } from "../hooks";
import { TargetPicker } from "./target-picker";

export function CouponForm({ coupon, onDone }: { coupon: Coupon | null; onDone: () => void }) {
  const refresh = useRefreshCoupons();
  const groups: { id: number; name: string; isActive?: boolean }[] = useCustomerGroups().data ?? [];
  const [defaultValues] = useState(() => toValues(coupon, new Date()));
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<CouponValues, unknown, CouponInput>({ resolver: zodResolver(couponSchema), defaultValues });
  const { errors, isSubmitting, isDirty } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const [type, categoryIds, productIds] = useWatch({ control, name: ["discountType", "categoryIds", "productIds"] });
  useLeaveWarning(isDirty && !isSubmitting);

  const used = coupon?.usedCount ?? 0;
  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      const saved = await saveCoupon(keepSeconds(body, coupon), coupon?.id);
      toast.success(coupon ? `Đã lưu mã ${saved.code}` : `Đã tạo mã ${saved.code}`);
      await refresh();
      onDone();
    }),
  );
  // Nhóm mã đang dùng phải có mặt ngay từ đầu, kể cả khi đã tắt hoặc danh sách nhóm chưa tải xong. Thiếu nó thì ô hiện "Mọi khách"
  const groupOptions = groups.filter(({ id, isActive }) => isActive || id === coupon?.customerGroupId);
  if (coupon?.customerGroupId && !groupOptions.some(({ id }) => id === coupon.customerGroupId)) groupOptions.push({ id: coupon.customerGroupId, name: `nhóm số ${coupon.customerGroupId}` });
  return (
    <form onSubmit={onSubmit} noValidate aria-label={coupon ? `Sửa mã ${coupon.code}` : "Tạo mã giảm giá"} className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-3">
        <Section title="Mức giảm" description={used > 0 ? `Đã có ${formatNumber(used)} lượt dùng nên mã, loại và mức giảm giữ nguyên. Muốn mức khác thì tắt mã này rồi tạo mã mới.` : undefined}>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Mã khách nhập" placeholder="CHAO10K" autoComplete="off" autoCapitalize="characters" maxLength={30} required error={errors.code?.message} {...register("code")} disabled={used > 0} />
            <TextField label="Tên nội bộ" placeholder="Chào khách mới tháng 1" autoComplete="off" required hint="Khách không thấy" error={errors.name?.message} {...register("name")} />
            <SelectField label="Loại" required error={errors.discountType?.message} {...register("discountType")} disabled={used > 0}>
              <option value="PERCENT">Giảm theo phần trăm</option>
              <option value="FIXED">Giảm một số tiền</option>
              <option value="FREE_SHIPPING">Miễn phí giao hàng</option>
            </SelectField>
            {type !== "FREE_SHIPPING" && (
              <TextField
                label={type === "PERCENT" ? "Giảm mấy phần trăm" : "Giảm bao nhiêu đồng"}
                placeholder={type === "PERCENT" ? "10" : "20.000"}
                inputMode="numeric"
                autoComplete="off"
                required
                error={errors.discountValue?.message}
                {...register("discountValue")}
                disabled={used > 0}
              />
            )}
            {type !== "FIXED" && <TextField label="Giảm nhiều nhất" placeholder="50.000" inputMode="numeric" autoComplete="off" hint="Đồng. Bỏ trống là không có trần" error={errors.maxDiscount?.message} {...register("maxDiscount")} />}
          </div>
        </Section>
        <Section title="Ai dùng được">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Đơn từ" placeholder="200.000" inputMode="numeric" autoComplete="off" hint="Đồng tiền hàng, chưa tính phí giao" error={errors.minOrderAmount?.message} {...register("minOrderAmount")} />
            <SelectField label="Nhóm khách" required error={errors.customerGroupId?.message} {...register("customerGroupId", { setValueAs: Number })}>
              <option value={0}>Mọi khách</option>
              {groupOptions.map(({ id, name }) => (
                <option key={id} value={id}>
                  Chỉ {name}
                </option>
              ))}
            </SelectField>
            <TextField label="Tổng số lượt" placeholder="1.000" inputMode="numeric" autoComplete="off" hint="Bỏ trống là không giới hạn" error={errors.usageLimit?.message} {...register("usageLimit")} />
            <TextField label="Mỗi khách dùng mấy lượt" inputMode="numeric" autoComplete="off" hint="Khách vãng lai tính theo số điện thoại" error={errors.perUserLimit?.message} {...register("perUserLimit")} />
            <Check label="Chỉ đơn đầu tiên" {...register("firstOrderOnly")} />
          </div>
        </Section>
        <Section title="Áp dụng cho hàng nào" description="Không chọn gì là cả cửa hàng. Chọn danh mục thì gồm cả danh mục con.">
          <TargetPicker
            categoryIds={categoryIds}
            productIds={productIds}
            onCategories={(ids) => setValue("categoryIds", ids, { shouldDirty: true })}
            onProducts={(ids) => setValue("productIds", ids, { shouldDirty: true })}
          />
          <FormError className="mt-3">{errors.categoryIds?.message ?? errors.productIds?.message}</FormError>
        </Section>
      </div>
      <aside className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-3">
        <Section title="Thời gian">
          <div className="flex flex-col gap-4">
            <TextField label="Bắt đầu" type="datetime-local" required error={errors.startsAt?.message} {...register("startsAt")} />
            <TextField label="Kết thúc" type="datetime-local" required error={errors.endsAt?.message} {...register("endsAt")} />
            <Check label="Đang bật" note="Tắt thì khách không dùng được nữa, đơn đã đặt vẫn giữ mức giảm" {...register("isActive")} />
            <Check label="Hiện ở giỏ hàng" note="Mọi khách đều thấy mã. Mã dành riêng một nhóm thì không hiện" {...register("isPublic")} />
          </div>
        </Section>
        <div className="flex flex-col gap-3 rounded-lg bg-card p-4">
          <FormError>{formError}</FormError>
          <FormButtons label={coupon ? "Lưu" : "Tạo mã"} isSubmitting={isSubmitting} onCancel={onDone} />
        </div>
      </aside>
    </form>
  );
}

const Check = ({ label, note, ...input }: ComponentProps<"input"> & { label: string; note?: string }) => (
  <label className="flex items-start gap-2 self-center">
    <input type="checkbox" className="mt-0.5 size-4 accent-primary" {...input} />
    <span>
      {label}
      {note && <span className="block text-[13px] text-muted-foreground">{note}</span>}
    </span>
  </label>
);
