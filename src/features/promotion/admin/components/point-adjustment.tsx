"use client";

import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormError, SelectField, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import { formatNumber } from "@/lib/format";
import { useApiSubmit } from "@/lib/use-api-submit";

import { useAdjustPoints } from "../hooks";

type Values = { sign: "1" | "-1"; points: string; note: string };

const EMPTY: Values = { sign: "1", points: "", note: "" };

/** Cộng bù hoặc trừ điểm của một khách. Khách đọc được lý do, nên bắt buộc ghi. */
export function PointAdjustment({ customerId, balance }: { customerId: number; balance: number }) {
  const canWrite = useCan("customer.write");
  const adjust = useAdjustPoints(customerId);
  const { register, handleSubmit, setError, reset, formState } = useForm<Values>({ defaultValues: EMPTY });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const onSubmit = handleSubmit(({ sign, points, note }) =>
    submit(async () => {
      await adjust({ points: Number(sign) * Number(points), note: note.trim() });
      reset(EMPTY);
    }),
  );
  const description = `Đang có ${formatNumber(balance)} điểm.`;
  if (!canWrite) return <Section title="Điểm tích luỹ" description={description} />;
  return (
    <Section title="Điểm tích luỹ" description={description}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
        <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-2">
          <SelectField label="Việc" required {...register("sign")}>
            <option value="1">Cộng</option>
            <option value="-1">Trừ</option>
          </SelectField>
          <TextField
            label="Số điểm"
            required
            inputMode="numeric"
            error={errors.points?.message}
            {...register("points", { validate: (value) => (/^\d{1,9}$/.test(value.trim()) && Number(value) > 0) || "Nhập số điểm lớn hơn 0" })}
          />
        </div>
        <TextField label="Lý do" required maxLength={300} hint="Khách đọc được dòng này" placeholder="Ví dụ: bù điểm đơn DH123" error={errors.note?.message} {...register("note", { validate: (value) => value.trim() !== "" || "Ghi lý do cho khách biết" })} />
        <FormError>{formError}</FormError>
        <Button type="submit" size="sm" className="self-start" disabled={isSubmitting}>
          Ghi vào sổ điểm
        </Button>
      </form>
    </Section>
  );
}
