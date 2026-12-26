"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { PhotoPicker } from "@/components/ui/photo-picker";
import { FormError, SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import { useMe } from "@/features/account/hooks";
import type { CreateTicketRequest, Me } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { createTicket } from "../hooks";
import { MAX_MESSAGE, MAX_PHOTOS, ticketSchema } from "../support";

type Props = { signedIn: boolean; orderCode: string };

/** Ai cũng gửi được. Đã đăng nhập thì điền sẵn tên, email và gửi được ảnh. */
export function TicketForm({ signedIn, orderCode }: Props) {
  const me = useMe(signedIn);
  // Form chỉ nhận giá trị ban đầu một lần, nên đợi có hồ sơ rồi mới mở. Tải hỏng thì cho khách tự điền
  if (me.isLoading) return <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
  return <Fields me={me.data} orderCode={orderCode} />;
}

function Fields({ me, orderCode }: { me: Me | undefined; orderCode: string }) {
  const router = useRouter();
  const [sent, setSent] = useState<{ code: string; email: string } | null>(null);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isUploading, setUploading] = useState(false);
  const { register, handleSubmit, setError, formState } = useForm<z.input<typeof ticketSchema>, unknown, CreateTicketRequest>({
    resolver: zodResolver(ticketSchema),
    defaultValues: { type: "QUESTION", orderCode, name: me?.fullName ?? "", email: me?.email ?? "", phone: me?.phone ?? "", subject: "", content: "" },
  });
  // Khoá nút tới khi trang của yêu cầu mở xong, bấm lần nữa lúc mạng chậm là ra yêu cầu thứ hai
  const [isLeaving, startLeaving] = useTransition();
  const { errors } = formState;
  const isSubmitting = formState.isSubmitting || isLeaving;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      const { code } = await createTicket({ ...values, attachmentUrls: imageUrls });
      if (!me) return setSent({ code, email: values.email });
      toast.success("Đã gửi, cửa hàng sẽ trả lời bạn ở trang này");
      startLeaving(() => router.push(`/tai-khoan/ho-tro/${code}`));
    }),
  );
  if (sent) {
    return (
      <div role="status">
        <Notice
          heading="h2"
          title={`Đã nhận yêu cầu ${sent.code}`}
          action={
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              Về trang chủ
            </Link>
          }
        >
          Cửa hàng trả lời qua email <b className="break-all text-foreground">{sent.email}</b>. Bạn ghi lại mã trên, cần hỏi tiếp thì gửi yêu cầu mới và nhắc mã này.
        </Notice>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Gửi yêu cầu hỗ trợ" className="grid gap-4 rounded-lg bg-card p-4 sm:grid-cols-2 md:p-5">
      <SelectField label="Bạn cần gì" required error={errors.type?.message} {...register("type")}>
        <option value="QUESTION">Hỏi về hàng hoặc đơn hàng</option>
        <option value="COMPLAINT">Khiếu nại</option>
        <option value="PRIVACY">Xem, sửa, xoá dữ liệu cá nhân</option>
      </SelectField>
      <TextField label="Mã đơn" placeholder="DH261225000001" autoComplete="off" autoCapitalize="characters" error={errors.orderCode?.message} {...register("orderCode")} />
      <TextField label="Tên của bạn" autoComplete="name" required error={errors.name?.message} {...register("name")} />
      <TextField label="Số điện thoại" type="tel" autoComplete="tel" error={errors.phone?.message} {...register("phone")} />
      <TextField label="Email nhận trả lời" type="email" autoComplete="email" required className="sm:col-span-2" error={errors.email?.message} {...register("email")} />
      <TextField label="Tiêu đề" placeholder="Ví dụ: đơn thiếu 10 con trở 10k" required className="sm:col-span-2" error={errors.subject?.message} {...register("subject")} />
      <TextAreaField label="Nội dung" rows={6} maxLength={MAX_MESSAGE} required className="sm:col-span-2" error={errors.content?.message} {...register("content")} />
      <div className="flex flex-col gap-4 sm:col-span-2">
        {/* Khách vãng lai không có phiên đăng nhập nên không xin được chữ ký tải ảnh */}
        {me && <PhotoPicker label="Ảnh kèm theo" purpose="SUPPORT_IMAGE" max={MAX_PHOTOS} urls={imageUrls} onChange={setImageUrls} onBusyChange={setUploading} />}
        <FormError>{formError}</FormError>
        <Button type="submit" size="lg" className="self-start" disabled={isSubmitting || isUploading}>
          {isSubmitting ? "Đang gửi" : "Gửi yêu cầu"}
        </Button>
      </div>
    </form>
  );
}
