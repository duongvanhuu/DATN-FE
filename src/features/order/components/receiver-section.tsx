"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { FormError, SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import { LocationFields } from "@/features/account/components/location-fields";
import { Section } from "@/features/account/components/section";
import type { Address } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

import type { CheckoutValues } from "../checkout";
import { usePickupLocations } from "../hooks";
import { ChoiceCard } from "./choice-card";

type Props = {
  signedIn: boolean;
  addresses: Address[];
  freeShippingThreshold: number | null;
};

export function ReceiverSection({ signedIn, addresses, freeShippingThreshold }: Props) {
  const { register, setValue, control, formState } = useFormContext<CheckoutValues>();
  const { errors } = formState;
  const [fulfillmentType, address, warehouseId] = useWatch({ control, name: ["fulfillmentType", "shippingAddress", "warehouseId"] });
  const isPickup = fulfillmentType === "PICKUP";
  const locations = usePickupLocations(isPickup);
  // Chỉ có một cửa hàng thì chọn luôn, khách không phải mở danh sách ra để chọn thứ duy nhất
  const onlyStore = locations.data?.length === 1 ? locations.data[0].id : null;
  useEffect(() => {
    if (isPickup && onlyStore !== null && warehouseId === 0) setValue("warehouseId", onlyStore);
  }, [isPickup, onlyStore, warehouseId, setValue]);

  const fillFrom = (addressId: number) => {
    const saved = addresses.find((a) => a.id === addressId);
    if (!saved) return setValue("shippingAddress", { provinceId: 0, wardId: 0, street: "" });
    const options = { shouldValidate: formState.isSubmitted };
    setValue("customerName", saved.recipientName, options);
    setValue("customerPhone", saved.phone, options);
    setValue("shippingAddress", { provinceId: saved.provinceId, wardId: saved.wardId, street: saved.street }, options);
  };
  const usedAddress = addresses.find((a) => a.provinceId === address.provinceId && a.wardId === address.wardId && a.street === address.street);

  return (
    <Section
      title="Nhận hàng"
      action={
        signedIn ? undefined : (
          <span className="text-[13px] text-muted-foreground">
            <Link href="/dang-nhap?returnTo=/gio-hang" className="text-link hover:underline">
              Đăng nhập
            </Link>{" "}
            để dùng địa chỉ đã lưu
          </span>
        )
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div role="radiogroup" aria-label="Cách nhận hàng" className="grid gap-2 sm:col-span-2 sm:grid-cols-2">
          <ChoiceCard
            title="Giao tận nơi"
            note={freeShippingThreshold ? `Miễn phí cho đơn từ ${formatMoney(freeShippingThreshold)}` : "Phí tính theo địa chỉ và khối lượng"}
            value="DELIVERY"
            {...register("fulfillmentType")}
          />
          <ChoiceCard title="Tới cửa hàng lấy" note="Không mất phí giao" value="PICKUP" {...register("fulfillmentType")} />
        </div>
        {!isPickup && addresses.length > 0 && (
          <SelectField label="Địa chỉ đã lưu" className="sm:col-span-2" value={usedAddress?.id ?? 0} onChange={(e) => fillFrom(Number(e.target.value))}>
            <option value={0}>Nhập địa chỉ khác</option>
            {addresses.map((a) => (
              <option key={a.id} value={a.id}>
                {a.recipientName}, {a.street}, {a.wardName}, {a.provinceName}
              </option>
            ))}
          </SelectField>
        )}
        <TextField label={isPickup ? "Họ tên người lấy" : "Họ tên người nhận"} autoComplete="name" required error={errors.customerName?.message} {...register("customerName")} />
        <TextField label="Số điện thoại" type="tel" autoComplete="tel" required error={errors.customerPhone?.message} {...register("customerPhone")} />
        <TextField label="Email nhận thông tin đơn" type="email" autoComplete="email" required className="sm:col-span-2" error={errors.customerEmail?.message} {...register("customerEmail")} />
        {isPickup ? (
          <div className="sm:col-span-2">
            <FormError>{locations.error?.message}</FormError>
            <SelectField
              label="Cửa hàng"
              required
              error={errors.warehouseId?.message}
              hint={locations.data?.find((l) => l.id === warehouseId)?.phone ? `Điện thoại ${locations.data.find((l) => l.id === warehouseId)?.phone}` : undefined}
              value={warehouseId}
              {...register("warehouseId", { setValueAs: Number })}
            >
              <option value={0}>{locations.isLoading ? "Đang tải" : "Chọn cửa hàng"}</option>
              {locations.data?.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}, {l.address}
                </option>
              ))}
            </SelectField>
          </div>
        ) : (
          <>
            <LocationFields
              provinceId={address.provinceId}
              wardId={address.wardId}
              province={register("shippingAddress.provinceId", { setValueAs: Number, onChange: () => setValue("shippingAddress.wardId", 0) })}
              ward={register("shippingAddress.wardId", { setValueAs: Number })}
              errors={errors.shippingAddress}
            />
            <TextField
              label="Số nhà, tên đường"
              autoComplete="street-address"
              required
              className="sm:col-span-2"
              error={errors.shippingAddress?.street?.message}
              {...register("shippingAddress.street")}
            />
          </>
        )}
        <TextAreaField label="Lời nhắn cho cửa hàng" rows={2} className="sm:col-span-2" error={errors.customerNote?.message} {...register("customerNote")} />
      </div>
    </Section>
  );
}
