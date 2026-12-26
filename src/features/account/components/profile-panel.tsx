"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormError, PasswordField, SelectField, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { AccountDeletionRequest, EmailChangeRequest, Me } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { meQuery, useRequiredMe } from "../hooks";
import { accountDeletionSchema, emailChangeSchema, profileSchema } from "../schemas";
import { CodeField } from "./code-field";
import { CompanySection } from "./company-section";
import { Section, SectionSkeleton } from "./section";

export function ProfilePanel() {
  const { me, error } = useRequiredMe();
  if (!me) return error ? <FormError>{error.message}</FormError> : <SectionSkeleton />;
  return (
    <div className="flex flex-col gap-3">
      <Section title="Thông tin cá nhân" description={me.customerGroup ? `Nhóm khách hàng: ${me.customerGroup}` : undefined}>
        <ProfileForm me={me} />
      </Section>
      <EmailSection me={me} />
      <CompanySection />
      {me.userType === "CUSTOMER" && me.email && <DeletionSection email={me.email} />}
    </div>
  );
}

function ProfileForm({ me }: { me: Me }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, setError, formState } = useForm<z.input<typeof profileSchema>, unknown, z.output<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: { fullName: me.fullName, phone: me.phone ?? "", gender: me.gender ?? undefined, dateOfBirth: me.dateOfBirth ?? "" },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      queryClient.setQueryData(meQuery.queryKey, (await unwrap(api.PATCH("/me", { body }))).data);
      toast.success("Đã lưu thông tin");
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label="Họ tên" autoComplete="name" required error={errors.fullName?.message} {...register("fullName")} />
      <TextField label="Số điện thoại" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <TextField label="Ngày sinh" type="date" autoComplete="bday" error={errors.dateOfBirth?.message} {...register("dateOfBirth")} />
      <SelectField label="Giới tính" error={errors.gender?.message} {...register("gender", { setValueAs: (value) => value || undefined })}>
        <option value="">Chưa chọn</option>
        <option value="MALE">Nam</option>
        <option value="FEMALE">Nữ</option>
        <option value="OTHER">Khác</option>
      </SelectField>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>
          Lưu thông tin
        </Button>
      </div>
    </form>
  );
}

function EmailSection({ me }: { me: Me }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <Section
      title="Email"
      description={me.hasPassword ? me.email : `${me.email}. Muốn đổi email thì đặt mật khẩu trước, ở trang Bảo mật.`}
      action={
        me.hasPassword && (
          <Button variant="plain" onClick={() => setOpen(!isOpen)} aria-expanded={isOpen}>
            {isOpen ? "Thôi" : "Đổi email"}
          </Button>
        )
      }
    >
      {isOpen && <EmailForm onDone={() => setOpen(false)} />}
    </Section>
  );
}

function EmailForm({ onDone }: { onDone: () => void }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, setError, trigger, getValues, formState } = useForm<EmailChangeRequest>({ resolver: zodResolver(emailChangeSchema) });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      queryClient.setQueryData(meQuery.queryKey, (await unwrap(api.PUT("/me/email", { body }))).data);
      toast.success(`Từ giờ đăng nhập bằng ${body.newEmail}`);
      onDone();
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
      <FormError>{formError}</FormError>
      <TextField label="Email mới" type="email" autoComplete="email" required error={errors.newEmail?.message} {...register("newEmail")} />
      <CodeField
        purpose="CHANGE_CONTACT"
        getEmail={async () => ((await trigger("newEmail", { shouldFocus: true })) ? getValues("newEmail") : null)}
        hint="Mã gửi tới email mới."
        error={errors.verificationCode?.message}
        {...register("verificationCode")}
      />
      <PasswordField label="Mật khẩu hiện tại" autoComplete="current-password" required error={errors.currentPassword?.message} {...register("currentPassword")} />
      <Button type="submit" className="self-start" disabled={isSubmitting}>
        Đổi email
      </Button>
    </form>
  );
}

function DeletionSection({ email }: { email: string }) {
  const [isOpen, setOpen] = useState(false);
  const { register, handleSubmit, setError, formState } = useForm<AccountDeletionRequest>({ resolver: zodResolver(accountDeletionSchema) });
  const { formError, submit } = useApiSubmit(setError);

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      await unwrap(api.POST("/me/deletion", { body }));
      window.location.replace("/");
    }),
  );

  return (
    <Section
      title="Xoá tài khoản"
      description="Xoá hồ sơ, sổ địa chỉ và điểm. Đơn hàng cũ vẫn được giữ theo luật nhưng không còn gắn với tên bạn. Không lấy lại được."
      action={
        <Button variant="plain" onClick={() => setOpen(!isOpen)} aria-expanded={isOpen}>
          {isOpen ? "Thôi" : "Xoá tài khoản"}
        </Button>
      }
    >
      {isOpen && (
        <form onSubmit={onSubmit} noValidate className="flex max-w-md flex-col gap-4">
          <FormError>{formError}</FormError>
          <CodeField purpose="DELETE_ACCOUNT" getEmail={async () => email} hint={`Mã gửi tới ${email}.`} error={formState.errors.verificationCode?.message} {...register("verificationCode")} />
          <Button type="submit" variant="buy" className="self-start" disabled={formState.isSubmitting}>
            Xoá hẳn tài khoản
          </Button>
        </form>
      )}
    </Section>
  );
}
