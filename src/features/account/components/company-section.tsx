"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { CompanyInput } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { companyKey, useCompany } from "../hooks";
import { companySchema } from "../schemas";
import { Section } from "./section";

/** Lưu sẵn để lần sau đặt hàng khỏi gõ lại. Đơn đã đặt giữ bản riêng nên sửa ở đây không đổi đơn cũ. */
export function CompanySection() {
  const { data: company, error } = useCompany();
  const [isOpen, setOpen] = useState(false);
  return (
    <Section
      title="Thông tin xuất hoá đơn"
      description={company ? `${company.companyName}, mã số thuế ${company.taxCode}` : "Mua cho công ty thì lưu sẵn ở đây, lúc đặt hàng chỉ cần tích một ô."}
      action={
        company !== undefined && (
          <Button variant="plain" onClick={() => setOpen(!isOpen)} aria-expanded={isOpen}>
            {isOpen ? "Thôi" : company ? "Sửa" : "Thêm"}
          </Button>
        )
      }
    >
      {error && <FormError>{error.message}</FormError>}
      {isOpen && company !== undefined && <CompanyForm company={company} onDone={() => setOpen(false)} />}
    </Section>
  );
}

function CompanyForm({ company, onDone }: { company: CompanyInput | null; onDone: () => void }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, setError, formState } = useForm<z.input<typeof companySchema>, unknown, z.output<typeof companySchema>>({
    resolver: zodResolver(companySchema),
    defaultValues: { companyName: company?.companyName ?? "", taxCode: company?.taxCode ?? "", address: company?.address ?? "", email: company?.email ?? "", phone: company?.phone ?? "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      queryClient.setQueryData(companyKey, (await unwrap(api.PUT("/me/company", { body }))).data);
      toast.success("Đã lưu thông tin xuất hoá đơn");
      onDone();
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label="Tên công ty" autoComplete="organization" required className="sm:col-span-2" error={errors.companyName?.message} {...register("companyName")} />
      <TextField label="Mã số thuế" autoComplete="off" required error={errors.taxCode?.message} {...register("taxCode")} />
      <TextField label="Số điện thoại" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <TextField label="Địa chỉ trên hoá đơn" autoComplete="off" required className="sm:col-span-2" error={errors.address?.message} {...register("address")} />
      <TextField label="Email nhận hoá đơn" type="email" autoComplete="email" required className="sm:col-span-2" error={errors.email?.message} {...register("email")} />
      <div className="sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>
          Lưu thông tin
        </Button>
      </div>
    </form>
  );
}
