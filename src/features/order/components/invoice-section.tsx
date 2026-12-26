"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";

import type { CheckoutValues } from "../checkout";

/** Hoá đơn công ty. Đa số khách không cần nên tích vào mới hiện các ô. */
export function InvoiceSection() {
  const { register, control, formState } = useFormContext<CheckoutValues>();
  const errors = formState.errors.invoice;
  const isWanted = useWatch({ control, name: "wantsInvoice" });
  return (
    <Section title="Hoá đơn">
      <label className="flex gap-2.5">
        <input type="checkbox" className="mt-0.5 size-[18px] shrink-0 accent-primary" {...register("wantsInvoice")} />
        <span>
          Xuất hoá đơn công ty
          <span className="block text-[13px] text-muted-foreground">Cửa hàng xuất sau khi giao hàng và gửi vào email</span>
        </span>
      </label>
      {isWanted && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TextField label="Tên công ty" autoComplete="organization" required className="sm:col-span-2" error={errors?.companyName?.message} {...register("invoice.companyName")} />
          <TextField label="Mã số thuế" autoComplete="off" required error={errors?.taxCode?.message} {...register("invoice.taxCode")} />
          <TextField label="Email nhận hoá đơn" type="email" autoComplete="email" required error={errors?.email?.message} {...register("invoice.email")} />
          <TextField label="Địa chỉ trên hoá đơn" autoComplete="off" required className="sm:col-span-2" error={errors?.address?.message} {...register("invoice.address")} />
        </div>
      )}
    </Section>
  );
}
