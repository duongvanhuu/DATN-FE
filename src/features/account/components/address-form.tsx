"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { FormError, TextField } from "@/components/ui/text-field";
import { api, unwrap } from "@/lib/api-client";
import type { Address, AddressInput } from "@/lib/api-types";
import { useApiSubmit } from "@/lib/use-api-submit";

import { addressSchema } from "../schemas";
import { LocationFields } from "./location-fields";

const EMPTY: AddressInput = { recipientName: "", phone: "", provinceId: 0, wardId: 0, street: "", isDefault: false };

/** Thêm địa chỉ mới, hoặc sửa địa chỉ cũ khi có `address`. */
export function AddressForm({ address, defaults, onDone, onCancel }: { address?: Address; defaults?: Partial<AddressInput>; onDone: (saved: Address) => void; onCancel?: () => void }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, setError, setValue, control, formState } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: address ?? { ...EMPTY, ...defaults },
  });
  const { errors, isSubmitting } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const [provinceId, wardId] = useWatch({ control, name: ["provinceId", "wardId"] });

  const onSubmit = handleSubmit((body) =>
    submit(async () => {
      const { data } = await unwrap(
        address ? api.PUT("/me/addresses/{addressId}", { params: { path: { addressId: address.id } }, body }) : api.POST("/me/addresses", { body }),
      );
      await queryClient.invalidateQueries({ queryKey: ["addresses"] });
      onDone(data);
    }),
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormError className="sm:col-span-2">{formError}</FormError>
      <TextField label="Người nhận" autoComplete="name" required error={errors.recipientName?.message} {...register("recipientName")} />
      <TextField label="Số điện thoại" type="tel" autoComplete="tel" required error={errors.phone?.message} {...register("phone")} />
      <LocationFields
        provinceId={provinceId}
        wardId={wardId}
        province={register("provinceId", { setValueAs: Number, onChange: () => setValue("wardId", 0) })}
        ward={register("wardId", { setValueAs: Number })}
        errors={errors}
      />
      <TextField label="Số nhà, tên đường" autoComplete="street-address" required className="sm:col-span-2" error={errors.street?.message} {...register("street")} />
      {!address?.isDefault && (
        <label className="flex items-center gap-2.5 sm:col-span-2">
          <input type="checkbox" className="size-[18px] accent-primary" {...register("isDefault")} />
          Dùng làm địa chỉ mặc định
        </label>
      )}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" disabled={isSubmitting}>
          {address ? "Lưu địa chỉ" : "Thêm địa chỉ"}
        </Button>
        {onCancel && (
          <Button variant="plain" onClick={onCancel}>
            Thôi
          </Button>
        )}
      </div>
    </form>
  );
}
