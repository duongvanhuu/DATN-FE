"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ReactNode, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormButtons } from "@/components/ui/form-buttons";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { AdminOrder, InvoiceInfo } from "@/lib/api-types";
import { formatDate, fromVietnamTime, todayInVietnam, vietnamDay } from "@/lib/format";
import { closeOnEscape, focusOnMount } from "@/lib/focus-on-mount";
import { useApiSubmit } from "@/lib/use-api-submit";

import { saveInvoiceNumber, useRefreshAdmin } from "../hooks";
import { isInvoiceDue } from "../order-flow";

/** Hoá đơn được xuất ở phần mềm hoá đơn điện tử. Ở đây cho nhân viên chép thông tin công ty, rồi ghi lại số hoá đơn. */
export function OrderInvoice({ order, canProcess }: { order: AdminOrder; canProcess: boolean }) {
  const [isEditing, setEditing] = useState<boolean | null>(null);
  const { invoice } = order;
  if (!invoice) return null;
  const canWrite = canProcess && order.status !== "CANCELLED";
  return (
    <Section
      title="Hoá đơn công ty"
      action={
        canWrite && !isEditing ? (
          <Button variant="link" size="inline" autoFocus={isEditing === false} onClick={() => setEditing(true)}>
            {invoice.invoiceNo ? "Sửa số" : "Ghi số"}
          </Button>
        ) : undefined
      }
    >
      <dl className="grid gap-2">
        <Line label="Tên công ty">{invoice.companyName}</Line>
        <Line label="Mã số thuế">{invoice.taxCode}</Line>
        <Line label="Địa chỉ">{invoice.address}</Line>
        <Line label="Gửi hoá đơn tới">{invoice.email}</Line>
        {invoice.invoiceNo && (
          <Line label="Đã xuất">
            Số {invoice.invoiceNo}
            {invoice.issuedAt && `, ngày ${formatDate(invoice.issuedAt)}`}
          </Line>
        )}
      </dl>
      {isInvoiceDue(order) && <p className="mt-3 text-buy">Hàng đã giao đi mà chưa có số hoá đơn.</p>}
      {canWrite && isEditing && <InvoiceForm order={order} invoice={invoice} onClose={() => setEditing(false)} />}
    </Section>
  );
}

function Line({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className="break-words select-all">{children}</dd>
    </div>
  );
}

const schema = z.object({
  invoiceNo: z.string().trim().min(1, "Nhập số hoá đơn").max(50, "Số hoá đơn dài quá 50 ký tự"),
  issuedAt: z.iso.date("Chọn ngày trên hoá đơn"),
});

function InvoiceForm({ order, invoice, onClose }: { order: AdminOrder; invoice: InvoiceInfo; onClose: () => void }) {
  const refresh = useRefreshAdmin();
  const [today] = useState(todayInVietnam);
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { invoiceNo: invoice.invoiceNo ?? "", issuedAt: invoice.issuedAt ? vietnamDay(new Date(invoice.issuedAt)) : today },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ invoiceNo, issuedAt }) =>
    submit(async () => {
      await saveInvoiceNumber(order.code, { invoiceNo, issuedAt: fromVietnamTime(`${issuedAt}T00:00`) });
      toast.success("Đã ghi số hoá đơn");
      onClose();
      await refresh();
    }),
  );
  return (
    <form onSubmit={onSubmit} noValidate ref={focusOnMount} tabIndex={-1} onKeyDown={closeOnEscape(onClose)} aria-label="Ghi số hoá đơn" className="mt-4 grid gap-4 border-t pt-4">
      <FormError>{formError}</FormError>
      <TextField label="Số hoá đơn" hint="Khách thấy số này ở trang đơn hàng" autoComplete="off" required error={errors.invoiceNo?.message} {...register("invoiceNo")} />
      <TextField label="Ngày trên hoá đơn" type="date" min={vietnamDay(new Date(order.placedAt))} max={today} required error={errors.issuedAt?.message} {...register("issuedAt")} />
      <FormButtons label="Lưu" isSubmitting={isSubmitting} onCancel={onClose} />
    </form>
  );
}
