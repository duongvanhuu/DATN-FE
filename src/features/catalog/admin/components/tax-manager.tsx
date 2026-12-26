"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-button";
import { FormError, SelectField, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import type { TaxClass, TaxRate } from "@/lib/api-types";
import { formatDate, formatPercent, todayInVietnam } from "@/lib/format";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { addTaxRate, taxClassesKey, useTaxClasses } from "../hooks";

/** Mức thuế chỉ thêm, không sửa: đơn cũ phải tra lại được đã tính theo mức nào. */
export function TaxManager() {
  const { data: classes, error } = useTaxClasses();
  if (error) return <FormError>{error.message}</FormError>;
  if (!classes) return <div className="h-96 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
      <div className="flex flex-col gap-3">
        {classes.map((taxClass) => (
          <TaxClassCard key={taxClass.id} taxClass={taxClass} />
        ))}
      </div>
      <RateForm classes={classes} />
    </div>
  );
}

function TaxClassCard({ taxClass: { name, currentRate, rates } }: { taxClass: TaxClass }) {
  const today = todayInVietnam();
  const current = rates.findLast((rate) => rate.validFrom <= today);
  return (
    <section className="rounded-lg bg-card p-4">
      <div className="flex justify-between gap-3">
        <h2 className="font-medium">{name}</h2>
        <p>
          Đang tính <b className="font-medium">{formatPercent(currentRate)}</b>
        </p>
      </div>
      <ul className="mt-2 divide-y">
        {rates.toReversed().map((rate) => (
          <li key={rate.validFrom} className="flex gap-4 py-2">
            <span className="w-16 tabular-nums">{formatPercent(rate.ratePercent)}</span>
            <span className="flex-1">Từ {formatDate(rate.validFrom)}</span>
            <span className="text-muted-foreground">{rate === current ? "Đang áp dụng" : rate.validFrom > today ? "Sắp áp dụng" : "Đã qua"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Values = TaxRate & { taxClassId: number };

function RateForm({ classes }: { classes: TaxClass[] }) {
  const refresh = useAfterSave(taxClassesKey);
  const { register, handleSubmit, setError, reset, control, formState } = useForm<Values>({ defaultValues: { taxClassId: classes[0]?.id, validFrom: "" } });
  const { errors, isSubmitting } = formState;
  // So thẳng giá trị đang có: `isDirty`, `dirtyFields` coi ô số trống (NaN) là đã sửa, gõ rồi xoá vẫn bị hỏi khi rời
  const [taxClassId, ratePercent, validFrom] = useWatch({ control, name: ["taxClassId", "ratePercent", "validFrom"] });
  const hasInput = Boolean(validFrom) || Number.isFinite(ratePercent) || (taxClassId !== undefined && taxClassId !== classes[0]?.id);
  useLeaveWarning(hasInput && !isSubmitting);
  const { formError, submit } = useApiSubmit(setError);
  const [asking, setAsking] = useState<Values | null>(null);

  const save = ({ taxClassId, ...rate }: Values) =>
    submit(async () => {
      await addTaxRate(taxClassId, rate);
      toast.success("Đã thêm mức thuế");
      await refresh();
      reset();
    });
  return (
    <Section title="Thêm mức thuế">
      <form onSubmit={handleSubmit(setAsking)} noValidate className="flex flex-col gap-4">
        <FormError>{formError}</FormError>
        <SelectField label="Nhóm thuế" required error={errors.taxClassId?.message} {...register("taxClassId", { valueAsNumber: true })}>
          {classes.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
        <TextField
          label="Thuế suất (%)"
          required
          type="number"
          step="any"
          error={errors.ratePercent?.message}
          {...register("ratePercent", { valueAsNumber: true, validate: (rate) => (rate >= 0 && rate <= 100) || "Nhập từ 0 tới 100" })}
        />
        <TextField label="Áp dụng từ ngày" required type="date" min={todayInVietnam()} hint="Tới ngày đó web tự đổi, không phải canh" error={errors.validFrom?.message} {...register("validFrom", { required: "Chọn ngày", validate: (day) => day >= todayInVietnam() || "Chọn từ hôm nay trở đi" })} />
        <Button type="submit" disabled={isSubmitting} className="self-start">
          Thêm mức thuế
        </Button>
      </form>
      <ConfirmDialog
        open={asking !== null}
        onClose={() => setAsking(null)}
        title={asking ? `Tính ${formatPercent(asking.ratePercent)} từ ${formatDate(asking.validFrom)}?` : ""}
        description="Thêm rồi thì không sửa, không xoá được. Muốn đổi thì thêm một mức cho ngày khác."
        confirmLabel="Thêm"
        onConfirm={() => asking && void save(asking)}
      />
    </Section>
  );
}
