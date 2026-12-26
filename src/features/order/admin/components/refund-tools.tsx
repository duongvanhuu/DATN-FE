"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, SelectField, TextField } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { parseCount } from "@/features/inventory/admin/stock-doc";
import type { AdminOrder, Refund } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber, fromVietnamTime, toVietnamTime } from "@/lib/format";
import { closeOnEscape, focusOnMount } from "@/lib/focus-on-mount";
import { useApiSubmit } from "@/lib/use-api-submit";

import { createOrderKeys, sendOrder } from "../../checkout";
import { ReasonForm } from "../../components/reason-form";
import { PAYMENT_LABELS } from "../../labels";
import { cancelRefund, confirmRefund, createRefund, useOrderAction, useReconcileRefund, useRefreshAdmin } from "../hooks";
import { amountWithoutCommand, isOpen, REFUND_METHOD, REFUND_RESULT, refundReason, refundSources } from "../refund-work";

const createSchema = z.object({
  paymentId: z.string(),
  method: z.enum(["GATEWAY", "MANUAL"]),
  amount: z.string().transform((text, ctx) => {
    const amount = parseCount(text);
    if (amount) return amount;
    ctx.addIssue({ code: "custom", message: "Phải là số tiền lớn hơn 0" });
    return z.NEVER;
  }),
  reason: z.string().trim().min(1, "Ghi lý do, khách đọc được trong email").max(255, "Lý do dài quá 255 ký tự"),
});

/** @param returnCode yêu cầu trả hàng mà lần hoàn này trả tiền cho, để về sau tra lại được */
export function RefundForm({ order, returnCode, onClose }: { order: AdminOrder; returnCode?: string; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const [keys] = useState(() => createOrderKeys());
  const owed = amountWithoutCommand(order);
  const sources = refundSources(order);
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<z.input<typeof createSchema>, unknown, z.output<typeof createSchema>>({
    resolver: zodResolver(createSchema),
    defaultValues: {
      paymentId: String(sources[0]?.payment.id ?? ""),
      method: sources[0]?.atGateway ? "GATEWAY" : "MANUAL",
      amount: formatNumber(Math.min(owed, sources[0]?.left ?? 0)),
      reason: refundReason(order),
    },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const [paymentId, method] = useWatch({ control, name: ["paymentId", "method"] });
  const source = sources.find(({ payment }) => String(payment.id) === paymentId);
  if (!source) return <FormError>Không còn lần thanh toán nào để hoàn. Tải lại trang để xem đơn đang ở đâu.</FormError>;

  const pay = (id: string) => {
    const next = sources.find(({ payment }) => String(payment.id) === id);
    setValue("paymentId", id);
    setValue("method", next?.atGateway ? "GATEWAY" : "MANUAL");
    setValue("amount", formatNumber(Math.min(owed, next?.left ?? 0)));
  };
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      const body = { ...values, paymentId: source.payment.id, returnCode };
      const refund = await sendOrder(() => createRefund(order.code, body, keys.keyFor(body)));
      (refund.status === "FAILED" ? toast.error : toast.success)(REFUND_RESULT[refund.status]);
      onClose();
      await refresh();
    }),
  );
  const gateway = PAYMENT_LABELS[source.payment.provider];
  return (
    <form onSubmit={onSubmit} noValidate ref={focusOnMount} tabIndex={-1} onKeyDown={closeOnEscape(onClose)} aria-label="Hoàn tiền" className="grid gap-4 rounded-lg border border-primary bg-card p-4 sm:grid-cols-2">
      <p className="sm:col-span-2">
        <b className="block">Hoàn {formatMoney(owed)} cho khách</b>
        <span className="text-[13px] text-muted-foreground">
          {method === "GATEWAY"
            ? `Bấm là tiền đi ngay: ${gateway} chuyển trả về đúng nơi khách đã dùng để trả.`
            : `Gọi ${order.customerPhone} hỏi số tài khoản. Tạo lệnh xong thì chuyển khoản, rồi quay lại bấm Đã chuyển khoản.`}
        </span>
      </p>
      <FormError className="sm:col-span-2">{formError}</FormError>
      {sources.length > 1 && (
        <SelectField label="Hoàn từ lần thanh toán" required className="sm:col-span-2" value={paymentId} error={errors.paymentId?.message} onChange={(event) => pay(event.target.value)}>
          {sources.map(({ payment, left }) => (
            <option key={payment.id} value={payment.id}>
              {PAYMENT_LABELS[payment.provider]}, {formatDateTime(payment.paidAt ?? payment.createdAt)}, còn hoàn được {formatMoney(left)}
            </option>
          ))}
        </SelectField>
      )}
      {source.atGateway && (
        <SelectField label="Cách hoàn" required error={errors.method?.message} {...register("method")}>
          <option value="GATEWAY">Qua {gateway}</option>
          <option value="MANUAL">Chuyển khoản tay</option>
        </SelectField>
      )}
      <TextField
        label="Số tiền hoàn (đồng)"
        inputMode="numeric"
        autoComplete="off"
        required
        hint={source.left < owed ? `Lần thanh toán này chỉ hoàn được ${formatMoney(source.left)}, phần còn lại tạo thêm lệnh khác` : undefined}
        error={errors.amount?.message}
        {...register("amount")}
      />
      <TextField label="Lý do" autoComplete="off" required className={source.atGateway ? "sm:col-span-2" : undefined} error={errors.reason?.message} {...register("reason")} />
      <FormButtons label={isSubmitting ? "Đang gửi" : method === "GATEWAY" ? `Hoàn qua ${gateway}` : "Tạo lệnh hoàn"} isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}

type RefundWork = "confirm" | "cancel";
export type OpenRefund = { id: number; work: RefundWork } | null;

export function RefundButtons({ refund, returnTo, onOpen }: { refund: Refund; returnTo?: RefundWork; onOpen: (open: OpenRefund) => void }) {
  const reconcile = useReconcileRefund();
  if (!useCan("order.refund") || !isOpen(refund)) return null;
  const isWaitingForGateway = refund.status === "PROCESSING";
  return (
    <span className="flex flex-wrap gap-2">
      {isWaitingForGateway && (
        <Button size="sm" variant="outline" disabled={reconcile.isPending} onClick={() => reconcile.mutate(refund.id)}>
          {reconcile.isPending ? "Đang hỏi" : "Hỏi lại cổng"}
        </Button>
      )}
      <Button size="sm" variant={isWaitingForGateway ? "plain" : "outline"} autoFocus={returnTo === "confirm"} onClick={() => onOpen({ id: refund.id, work: "confirm" })}>
        {isWaitingForGateway ? "Cổng đã hoàn" : "Đã chuyển khoản"}
      </Button>
      <Button size="sm" variant="plain" autoFocus={returnTo === "cancel"} onClick={() => onOpen({ id: refund.id, work: "cancel" })}>
        Bỏ lệnh
      </Button>
    </span>
  );
}

export function RefundWorkForm({ refund, work, onClose }: { refund: Refund; work: RefundWork; onClose: () => void }) {
  const action = useOrderAction();
  if (work === "confirm") return <ConfirmForm refund={refund} onClose={onClose} />;
  const isGateway = refund.method === "GATEWAY";
  return (
    <ReasonForm
      title={`Bỏ lệnh hoàn ${formatMoney(refund.amount)}?`}
      description={
        isGateway
          ? "Mở trang quản lý của cổng, chắc chắn tiền chưa đi rồi hãy bỏ. Bỏ xong thì tạo lại được lệnh khác, và khách sẽ nhận tiền hai lần nếu cổng thật ra đã hoàn."
          : "Chỉ bỏ khi chưa chuyển khoản. Đơn vẫn còn nợ khách, tạo lại được lệnh khác."
      }
      suggestions={isGateway ? ["Trang của cổng không có lệnh hoàn này"] : ["Khách đổi số tài khoản", "Tạo nhầm số tiền"]}
      confirmLabel="Bỏ lệnh"
      maxLength={255}
      isBusy={action.isPending}
      onConfirm={(reason) => action.mutate({ run: () => cancelRefund(refund.id, reason), done: "Đã bỏ lệnh hoàn" }, { onSettled: onClose })}
      onClose={onClose}
    />
  );
}

const confirmSchema = z.object({
  transferredAt: z.string().min(1, "Chọn lúc tiền đi"),
  reference: z.string().trim().min(1, "Chép mã giao dịch, để sau này tra lại được").max(50, "Mã dài quá 50 ký tự"),
  note: z.string().trim().max(255, "Ghi chú dài quá 255 ký tự"),
});

function ConfirmForm({ refund, onClose }: { refund: Refund; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const [now] = useState(() => toVietnamTime(new Date()));
  const { register, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(confirmSchema), defaultValues: { transferredAt: now, reference: "", note: "" } });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ transferredAt, reference, note }) =>
    submit(
      async () => {
        await confirmRefund(refund.id, { transferredAt: fromVietnamTime(transferredAt), reference, note: note || undefined });
        toast.success(`Đã hoàn ${formatMoney(refund.amount)}, khách nhận được email báo`);
        onClose();
        await refresh();
      },
      // Người khác, hoặc việc tự hỏi cổng mỗi giờ, vừa đóng lệnh này: tải lại để thấy
      (error) => void (error.code === "INVALID_TRANSITION" && refresh()),
    ),
  );
  return (
    <form onSubmit={onSubmit} noValidate onKeyDown={closeOnEscape(onClose)} aria-label="Xác nhận đã hoàn tiền" className="grid gap-4 rounded-lg border border-primary p-4 sm:grid-cols-2">
      <p className="sm:col-span-2">
        <b className="block">
          Đã hoàn {formatMoney(refund.amount)} cho đơn {refund.orderCode}?
        </b>
        <span className="text-[13px] text-muted-foreground">
          {refund.method === "GATEWAY" ? "Chỉ bấm khi trang quản lý của cổng báo lệnh hoàn này đã xong." : "Chỉ bấm khi ngân hàng báo đã chuyển xong."} Khách nhận email ngay, ghi rồi thì không rút lại được.
        </span>
      </p>
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label={refund.method === "GATEWAY" ? "Mã hoàn tiền ở cổng" : "Mã giao dịch ngân hàng"} required autoComplete="off" autoFocus error={errors.reference?.message} {...register("reference")} />
      <TextField label="Tiền đi lúc" type="datetime-local" max={now} required error={errors.transferredAt?.message} {...register("transferredAt")} />
      <TextField label="Ghi chú" autoComplete="off" className="sm:col-span-2" error={errors.note?.message} {...register("note")} />
      <FormButtons label="Đã hoàn tiền" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}

/** Ai tạo, vì sao, cổng hoặc nhân viên nói gì. */
export const refundDetails = ({ reason, createdBy, reference, responseMessage }: Refund) =>
  [reason, createdBy && `${createdBy} tạo`, reference && `mã giao dịch ${reference}`, responseMessage].filter(Boolean).join(", ");

export const refundMethod = ({ method, provider }: Refund) => (method === "GATEWAY" ? `Qua ${PAYMENT_LABELS[provider]}` : REFUND_METHOD.MANUAL);
