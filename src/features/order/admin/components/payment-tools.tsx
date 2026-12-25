"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, TextField } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import type { AdminPayment } from "@/lib/api-types";
import { formatMoney, fromVietnamTime, toVietnamTime } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { confirmPayment, useReconcile, useRefreshAdmin } from "../hooks";
import { canConfirm, canReconcile, confirmHint } from "../payment-work";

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
  receivedAt: z.string().min(1, "Chọn lúc tiền về"),
  reference: z.string().trim().max(50, "Mã dài quá 50 ký tự"),
  note: z.string().trim().max(255, "Ghi chú dài quá 255 ký tự"),
});

export function PaymentConfirmForm({ payment, onClose }: { payment: AdminPayment; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const [now] = useState(() => toVietnamTime(new Date()));
  const { register, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { receivedAt: now, reference: "", note: "" } });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ receivedAt, reference, note }) =>
    submit(
      async () => {
        await confirmPayment(payment.id, { receivedAt: fromVietnamTime(receivedAt), reference: reference || undefined, note: note || undefined });
        toast.success(`Đã ghi nhận ${formatMoney(payment.amount)} cho đơn ${payment.orderCode}`);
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
        <b className="block">Đã nhận đủ {formatMoney(payment.amount)}?</b>
        <span className="text-[13px] text-muted-foreground">{confirmHint(payment)} Ghi rồi thì không rút lại được.</span>
      </p>
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label="Tiền về lúc" type="datetime-local" max={now} required error={errors.receivedAt?.message} {...register("receivedAt")} />
      <TextField label="Mã giao dịch" hint="Chép từ sao kê, để một khoản không bị tính cho hai đơn" autoComplete="off" error={errors.reference?.message} {...register("reference")} />
      <TextField label="Ghi chú" autoComplete="off" className="sm:col-span-2" error={errors.note?.message} {...register("note")} />
      <FormButtons label="Đã nhận đủ tiền" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}
