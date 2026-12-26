"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { SelectField, TextAreaField, TextField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";

import { categoryOptions } from "../category-options";
import { useAdminBrands, useAdminCategories, useTaxClasses } from "../hooks";
import { asNumber, type ProductFormValues } from "../product-form-values";
import { PRODUCT_STATUS } from "../product-status";

const LIFECYCLES = { ACTIVE: "Đang sản xuất", NRND: "Không nên dùng cho mạch mới", LAST_TIME_BUY: "Sắp ngừng sản xuất", OBSOLETE: "Đã ngừng sản xuất" };

const orUndefined = { setValueAs: (value: unknown) => Number(value) || undefined };
const orNull = { setValueAs: (value: unknown) => value || null };

/** Cột phải: trạng thái, phân loại, thuế và phần dành cho Google. */
export function ProductSidePanel({ onCategoryChange }: { onCategoryChange: (categoryId: number | undefined) => void }) {
  const { register, control, setValue, formState } = useFormContext<ProductFormValues>();
  const { errors } = formState;
  const categories = categoryOptions(useAdminCategories().data ?? []).filter((c) => c.isLeaf);
  const brands = useAdminBrands().data ?? [];
  const taxClasses = useTaxClasses().data ?? [];
  // Các ô chọn nhận `value` từ form, vì danh sách tải về sau khi form đã mở
  const [categoryId, brandId, taxClassId, isRohs] = useWatch({ control, name: ["categoryId", "brandId", "taxClassId", "isRohs"] });

  return (
    <div className="flex flex-col gap-3">
      <Section title="Trạng thái">
        <div className="flex flex-col gap-2">
          {Object.entries(PRODUCT_STATUS).map(([value, label]) => (
            <label key={value} className="flex items-center gap-2">
              <input type="radio" value={value} className="size-4 accent-primary" {...register("status")} />
              {label}
            </label>
          ))}
          <label className="mt-1 flex items-center gap-2 border-t pt-3">
            <input type="checkbox" className="size-4 accent-primary" {...register("isFeatured")} />
            Hiện ở trang chủ
          </label>
        </div>
      </Section>
      <Section title="Phân loại">
        <div className="flex flex-col gap-4">
          <SelectField
            label="Danh mục"
            required
            value={categoryId ?? ""}
            error={errors.categoryId?.message}
            {...register("categoryId", { ...orUndefined, onChange: (e) => onCategoryChange(Number(e.target.value) || undefined) })}
          >
            <option value="">Chưa phân loại</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </SelectField>
          <SelectField label="Thương hiệu" value={brandId ?? ""} error={errors.brandId?.message} {...register("brandId", asNumber)}>
            <option value="">Không ghi</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </SelectField>
          <SelectField label="Thuế" required value={taxClassId ?? ""} error={errors.taxClassId?.message} {...register("taxClassId", orUndefined)}>
            <option value="">Chọn nhóm thuế</option>
            {taxClasses.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}: {t.currentRate}%
              </option>
            ))}
          </SelectField>
          <div className="grid grid-cols-2 gap-3">
            <TextField label="Bảo hành" type="number" min={0} required hint="Tháng, 0 là không" error={errors.warrantyMonths?.message} {...register("warrantyMonths", asNumber)} />
            <TextField label="Xuất xứ" maxLength={2} required hint="Mã nước, như VN" error={errors.originCountry?.message} {...register("originCountry", { setValueAs: (v: string | null) => v?.toUpperCase() || null })} />
          </div>
          <SelectField
            label="Chuẩn RoHS"
            required
            value={isRohs == null ? "" : String(isRohs)}
            onChange={(e) => setValue("isRohs", e.target.value === "" ? null : e.target.value === "true", { shouldDirty: true })}
          >
            <option value="">Chưa rõ</option>
            <option value="true">Đạt</option>
            <option value="false">Không đạt</option>
          </SelectField>
          <SelectField label="Vòng đời linh kiện" required {...register("lifecycleStatus", orNull)}>
            <option value="">Chưa rõ</option>
            {Object.entries(LIFECYCLES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectField>
        </div>
      </Section>
      <Section title="Tìm kiếm">
        <div className="flex flex-col gap-4">
          <TextAreaField label="Từ khoá phụ" hint="Tên gọi khác khách hay gõ, cách nhau bằng dấu phẩy" rows={2} error={errors.searchKeywords?.message} {...register("searchKeywords")} />
          <TextField label="Đường dẫn" hint="Để trống thì tự lấy từ tên. Đổi thì link cũ tự chuyển sang link mới." error={errors.slug?.message} {...register("slug", orNull)} />
          <TextField label="Tiêu đề trên Google" error={errors.metaTitle?.message} {...register("metaTitle")} />
          <TextAreaField label="Mô tả trên Google" error={errors.metaDescription?.message} {...register("metaDescription")} />
        </div>
      </Section>
    </div>
  );
}
