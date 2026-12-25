"use client";

import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

import { SelectField } from "@/components/ui/text-field";

import { useProvinces, useWards } from "../hooks";

type Props = {
  provinceId: number;
  wardId: number;
  /** Kết quả của `register(...)`, nhớ đặt `setValueAs: Number` và xoá phường khi đổi tỉnh. */
  province: UseFormRegisterReturn;
  ward: UseFormRegisterReturn;
  errors?: { provinceId?: FieldError; wardId?: FieldError };
  /** Mặc định là bắt buộc. */
  required?: boolean;
};

/** Hai ô chọn tỉnh và phường, địa chỉ Việt Nam chỉ còn hai cấp. */
export function LocationFields({ provinceId, wardId, province, ward, errors, required = true }: Props) {
  const provinces = useProvinces();
  const wards = useWards(provinceId);
  // Truyền `value`: danh sách tải về sau, không có thì ô chọn quên mất giá trị cũ khi sửa địa chỉ
  return (
    <>
      <SelectField label="Tỉnh, thành phố" required={required} error={errors?.provinceId?.message ?? provinces.error?.message} value={provinceId} {...province}>
        <option value={0}>{provinces.isLoading ? "Đang tải" : "Chọn tỉnh, thành phố"}</option>
        {provinces.data?.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </SelectField>
      <SelectField label="Phường, xã" required={required} disabled={!provinceId} error={errors?.wardId?.message ?? wards.error?.message} value={wardId} {...ward}>
        <option value={0}>{wards.isLoading ? "Đang tải" : "Chọn phường, xã"}</option>
        {wards.data?.map((w) => (
          <option key={w.id} value={w.id}>
            {w.name}
          </option>
        ))}
      </SelectField>
    </>
  );
}
