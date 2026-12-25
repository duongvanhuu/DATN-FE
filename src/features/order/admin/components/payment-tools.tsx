"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, TextField } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { parseCount } from "@/features/inventory/admin/stock-doc";
import type { AdminPayment } from "@/lib/api-types";
import { formatMoney, formatNumber, fromVietnamTime, toVietnamTime } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { confirmPayment, useReconcile, useRefreshAdmin } from "../hooks";
import { amountNote, canConfirm, canReconcile, confirmHint } from "../payment-work";

/** Việc làm được với một lần trả tiền. Không có quyền hoặc không còn gì để làm thì không hiện gì. */
export function PaymentButtons({ payment, onConfirm }: { payment: AdminPayment; onConfirm: () => void }) {
  const reconcile = useReconcile();
  const mayConfirm = useCan("payment.confirm") && canConfirm(payment);
  const mayReconcile = useCan("order.process") && canReconcile(payment);
  if (!mayConfirm && !mayReconcile) return null;
  return (
    <span className="flex flex-wrap gap-2">
      {mayConfirm && (
        <Button size="sm" variant="outline" onClick={onConfirm}>
          Ghi nhận tiền
        </Button>
      )}
      {mayReconcile && (
        <Button size="sm" variant="plain" disabled={reconcile.isPending} onClick={() => reconcile.mutate(payment.id)}>
          {reconcile.isPending ? "Đang hỏi" : "Hỏi lại cổng"}
        </Button>
      )}
    </span>
  );
}

const schema = z.object({
  amount: z.string().transform((text, ctx) => {
    const amount = parseCount(text);
    if (amount) return amount;
    ctx.addIssue({ code: "custom", message: text.trim() ? "Phải là số tiền lớn hơn 0" : "Nhập số tiền thật nhận" });
    return z.NEVER;
  }),
  receivedAt: z.string().min(1, "Chọn lúc tiền về"),
  reference: z.string().trim().max(50, "Mã dài quá 50 ký tự"),
  note: z.string().trim().max(255, "Ghi chú dài quá 255 ký tự"),
});

export function PaymentConfirmForm({ payment, onClose }: { payment: AdminPayment; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const [now] = useState(() => toVietnamTime(new Date()));
  const { register, handleSubmit, setError, control, formState } = useForm({
    resolver: zodResolver(schema),
    // Cổng báo sai số tiền thì để trống, buộc nhân viên đọc số thật chứ không bấm theo số điền sẵn
    defaultValues: { amount: payment.status === "REVIEW" ? "" : formatNumber(payment.amount), receivedAt: now, reference: "", note: "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const difference = amountNote(payment, parseCount(useWatch({ control, name: "amount" })));
  const onSubmit = handleSubmit(({ amount, receivedAt, reference, note }) =>
    submit(
      async () => {
        await confirmPayment(payment.id, { amount, receivedAt: fromVietnamTime(receivedAt), reference: reference || undefined, note: note || undefined });
        toast.success(`Đã ghi nhận ${formatMoney(amount)} cho đơn ${payment.orderCode}`);
        onClose();
        await refresh();
      },
      // Người khác vừa ghi nhận khoản này: tải lại để thấy
      (error) => void (error.code === "INVALID_TRANSITION" && refresh()),
    ),
  );
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Ghi nhận tiền" className="grid gap-4 rounded-lg border border-primary p-4 sm:grid-cols-2">
      <p className="sm:col-span-2">
        <b className="block">
          Khách phải trả {formatMoney(payment.amount)} cho đơn {payment.orderCode}
        </b>
        <span className="text-[13px] text-muted-foreground">{confirmHint(payment)} Ghi rồi thì không rút lại được.</span>
      </p>
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label="Số tiền thật nhận (đồng)" inputMode="numeric" autoComplete="off" required hint={difference ?? undefined} error={errors.amount?.message} {...register("amount")} />
      <TextField label="Tiền về lúc" type="datetime-local" max={now} required error={errors.receivedAt?.message} {...register("receivedAt")} />
      <TextField label="Mã giao dịch" hint="Chép từ sao kê, để một khoản không bị tính cho hai đơn" autoComplete="off" error={errors.reference?.message} {...register("reference")} />
      <TextField label="Ghi chú" autoComplete="off" error={errors.note?.message} {...register("note")} />
      <FormButtons label="Đã nhận tiền" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}
