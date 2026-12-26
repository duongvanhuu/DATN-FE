"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "cn";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FormError } from "@/components/ui/text-field";
import { useCan, useProvinces } from "@/features/account/hooks";
import type { ShippingRate } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";
import { useLeaveWarning } from "@/lib/use-leave-warning";

import { saveShippingRates, shippingRatesKey, useShippingRates } from "../hooks";
import { groupByProvince, shippingRatesSchema, type ShippingRatesValues } from "../shipping-rates";

export function ShippingRateForm() {
  const { data, error } = useShippingRates();
  if (error) return <FormError>{error.message}</FormError>;
  return data ? <RateForm saved={data} /> : <div className="h-96 animate-pulse rounded-lg bg-card" />;
}

const COLUMNS = [
  { name: "maxWeightGram", label: "Đơn nặng tới (gram)", width: "w-32" },
  { name: "fee", label: "Phí (đồng)", width: "w-32" },
  { name: "minDays", label: "Nhanh nhất (ngày)", width: "w-20" },
  { name: "maxDays", label: "Chậm nhất (ngày)", width: "w-20" },
] as const;

/** Sửa cả bảng rồi lưu một lần, vì backend cũng thay cả bảng. */
function RateForm({ saved }: { saved: ShippingRate[] }) {
  const queryClient = useQueryClient();
  const canWrite = useCan("setting.write");
  const provinces = useProvinces().data ?? [];
  const { register, control, handleSubmit, setError, reset, formState } = useForm<ShippingRatesValues>({ resolver: zodResolver(shippingRatesSchema), defaultValues: { rates: saved } });
  const { fields, append, remove } = useFieldArray({ control, name: "rates", keyName: "key" });
  const { errors, isSubmitting, isDirty } = formState;
  const { formError, submit } = useApiSubmit(setError);
  useLeaveWarning(isDirty);

  const onSubmit = handleSubmit(({ rates }) =>
    submit(async () => {
      const next = await saveShippingRates(rates);
      queryClient.setQueryData(shippingRatesKey, next);
      reset({ rates: next });
      toast.success("Đã lưu bảng phí giao hàng");
    }),
  );
  const groups = groupByProvince(fields);
  const nameOf = (id: number | null) => (id === null ? "Các tỉnh còn lại" : (provinces.find((province) => province.id === id)?.name ?? `Tỉnh số ${id}`));
  const addRow = (provinceId: number | null, like?: ShippingRate) => append({ provinceId, maxWeightGram: NaN, fee: NaN, minDays: like?.minDays ?? 2, maxDays: like?.maxDays ?? 5 });

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-3xl">
      <p className="mb-3 text-muted-foreground">
        Tỉnh có bảng riêng thì chỉ dùng bảng đó. Đơn nặng hơn mức cao nhất thì khách không đặt được trên web, trang sẽ mời gọi hotline.
      </p>
      <FormError className="mb-3">{formError ?? errors.rates?.message ?? errors.rates?.root?.message}</FormError>
      <fieldset disabled={!canWrite || isSubmitting} className="flex min-w-0 flex-col gap-3">
        {groups.map(({ provinceId, indexes }) => (
          <section key={provinceId ?? "rest"} className="overflow-x-auto rounded-lg bg-card p-4">
            <h2 className="font-medium">{nameOf(provinceId)}</h2>
            {indexes.length > 0 && (
              <table className="mt-2 text-left">
                <thead className="text-[13px] text-muted-foreground">
                  <tr>
                    {COLUMNS.map(({ name, label }) => (
                      <th scope="col" key={name} className="pr-3 pb-1 align-bottom font-medium">
                        {label}
                      </th>
                    ))}
                    <th scope="col" />
                  </tr>
                </thead>
                <tbody>
                  {indexes.map((index, i) => (
                    <tr key={fields[index].key} className="align-top">
                      {COLUMNS.map(({ name, label, width }) => {
                        const message = errors.rates?.[index]?.[name]?.message;
                        return (
                          <td key={name} className="pr-3 pb-2">
                            <input
                              type="number"
                              inputMode="numeric"
                              aria-label={`${nameOf(provinceId)}, mức ${i + 1}, ${label.toLowerCase()}`}
                              aria-invalid={message ? true : undefined}
                              className={cn("h-10 rounded-md border border-input bg-card px-2.5 text-right disabled:bg-muted", width, message && "border-buy")}
                              {...register(`rates.${index}.${name}`, { valueAsNumber: true })}
                            />
                            {message && <span className="mt-0.5 block max-w-32 text-[13px] text-buy">{message}</span>}
                          </td>
                        );
                      })}
                      <td>
                        {canWrite && (
                          <Button variant="link" size="inline" className="h-10" aria-label={`Bỏ mức ${i + 1} của ${nameOf(provinceId)}`} onClick={() => remove(index)}>
                            Bỏ
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {canWrite && (
              <Button variant="link" size="inline" className="mt-1" aria-label={`Thêm mức cho ${nameOf(provinceId)}`} onClick={() => addRow(provinceId, fields[indexes.at(-1) ?? -1])}>
                Thêm mức
              </Button>
            )}
          </section>
        ))}
        {canWrite && (
          <select
            aria-label="Thêm bảng riêng cho một tỉnh"
            value=""
            onChange={(e) => addRow(Number(e.target.value))}
            className="h-10 self-start rounded-md border border-input bg-card px-2.5"
          >
            <option value="">Thêm bảng riêng cho một tỉnh</option>
            {provinces
              .filter(({ id }) => !groups.some((group) => group.provinceId === id))
              .map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
          </select>
        )}
      </fieldset>
      {canWrite && (
        <div className="sticky bottom-0 mt-3 flex gap-3 border-t bg-background py-3">
          <Button type="submit" disabled={!isDirty || isSubmitting}>
            Lưu bảng phí
          </Button>
          {isDirty && (
            <Button variant="plain" disabled={isSubmitting} onClick={() => reset()}>
              Bỏ thay đổi
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
