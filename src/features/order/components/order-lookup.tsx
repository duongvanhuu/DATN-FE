"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { phone } from "@/features/account/schemas";
import type { OrderLookupResult } from "@/lib/api-types";
import { formatDateTime } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { lookupOrder } from "../hooks";
import { PAYMENT_STATUS } from "../labels";
import { OrderStatus } from "./order-status";
import { OrderTimeline } from "./order-timeline";

const schema = z.object({ code: z.string().trim().toUpperCase().min(1, "Nhập mã đơn, ví dụ DH261225000001"), phone });

/** Mất email vẫn biết đơn tới đâu. Ai biết mã và số điện thoại cũng tra được, nên backend không trả tên, địa chỉ hay món hàng. */
export function OrderLookup() {
  const [found, setFound] = useState<OrderLookupResult | null>(null);
  const { register, handleSubmit, setError, formState } = useForm({ resolver: zodResolver(schema), defaultValues: { code: "", phone: "" } });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit((values) => {
    setFound(null);
    return submit(async () => setFound(await lookupOrder(values)));
  });
  return (
    <div className="stack-face">
      <form onSubmit={onSubmit} noValidate aria-label="Tra cứu đơn" className="mx-auto flex w-full max-w-[420px] flex-col gap-4 px-4 py-6">
        <FormError>{formError}</FormError>
        <TextField label="Mã đơn" placeholder="DH261225000001" autoComplete="off" autoCapitalize="characters" required error={errors.code?.message} {...register("code")} />
        <TextField label="Số điện thoại đặt hàng" type="tel" autoComplete="tel" required error={errors.phone?.message} {...register("phone")} />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Đang tìm" : "Xem đơn"}
        </Button>
      </form>
      {/* Vùng thông báo phải có sẵn trước khi kết quả về thì trình đọc màn hình mới đọc */}
      <div role="status" className="empty:border-t-0">
        {found && (
          <Section title={`Đơn ${found.code}`} description={`Đặt lúc ${formatDateTime(found.placedAt)}. ${PAYMENT_STATUS[found.paymentStatus]}.${found.trackingCode ? ` Mã vận đơn ${found.trackingCode}.` : ""}`} action={<OrderStatus status={found.status} />}>
            <OrderTimeline entries={found.timeline} />
            <p className="mt-4 border-t pt-3 text-[13px] text-muted-foreground">Muốn xem món hàng, huỷ hoặc trả tiền thì mở đường dẫn trong email đặt hàng, hoặc đăng nhập nếu đã đặt bằng tài khoản.</p>
          </Section>
        )}
      </div>
    </div>
  );
}
