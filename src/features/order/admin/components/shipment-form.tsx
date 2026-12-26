"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, TextField } from "@/components/ui/text-field";
import type { AdminOrder } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";
import { closeOnEscape } from "@/lib/focus-on-mount";
import { useApiSubmit } from "@/lib/use-api-submit";

import { amountToCollect } from "../../money";
import { createShipment, useRefreshAdmin } from "../hooks";

const schema = z.object({
  weightGram: z.coerce.number("Nhập số gam").int("Nhập số nguyên").min(1, "Cân gói hàng rồi ghi số gam"),
  trackingCode: z.string().trim().max(50, "Mã dài quá 50 ký tự"),
  note: z.string().trim().max(300, "Lời dặn dài quá 300 ký tự"),
});
type Values = z.input<typeof schema>;

/** Hiện chỉ có shop tự giao. Gửi qua hãng nào đó thì nhân viên chép mã của hãng vào đây. */
export function ShipmentForm({ order, onClose }: { order: AdminOrder; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  // Tổng cân nặng đã khai của các món, chưa tính hộp. 0 là chưa món nào được khai cân nặng
  const estimated = order.estimatedWeightGram;
  const { register, handleSubmit, setError, formState } = useForm<Values, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { weightGram: estimated ? String(estimated) : "", trackingCode: "", note: order.customerNote?.slice(0, 300) ?? "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ weightGram, trackingCode, note }) =>
    submit(async () => {
      await createShipment(order.code, { carrier: "SELF", weightGram, trackingCode: trackingCode || undefined, note: note || undefined });
      toast.success("Đã tạo vận đơn");
      onClose();
      await refresh();
    }),
  );
  const collect = amountToCollect(order);
  return (
    <form onSubmit={onSubmit} noValidate onKeyDown={closeOnEscape(onClose)} aria-label="Tạo vận đơn" className="grid gap-4 rounded-lg border border-primary p-4 sm:grid-cols-2">
      <p className="sm:col-span-2">
        <b className="block">Tạo vận đơn</b>
        <span className="text-[13px] text-muted-foreground">{collect > 0 ? `Người giao thu của khách ${formatMoney(collect)}.` : "Khách đã trả đủ, người giao không thu tiền."}</span>
      </p>
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField
        label="Cân nặng cả gói (gam)"
        inputMode="numeric"
        required
        autoFocus
        hint={estimated ? `Điền sẵn ${formatNumber(estimated)} g là tổng cân nặng đã khai của hàng, chưa tính hộp. Cân lại rồi sửa nếu lệch` : undefined}
        error={errors.weightGram?.message}
        {...register("weightGram")}
      />
      <TextField label="Mã vận đơn của hãng" hint="Gửi qua hãng vận chuyển thì chép mã của họ vào đây, khách nhận được trong email" error={errors.trackingCode?.message} {...register("trackingCode")} />
      <TextField label="Dặn người giao" className="sm:col-span-2" error={errors.note?.message} {...register("note")} />
      <FormButtons label="Tạo vận đơn" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}
