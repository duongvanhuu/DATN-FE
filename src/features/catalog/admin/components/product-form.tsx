"use client";

import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { FormError, TextAreaField, TextField } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import { Section } from "@/features/account/components/section";
import { ApiError } from "@/lib/api-client";
import type { AdminProduct, SpecDef } from "@/lib/api-types";
import { useAfterSave } from "@/lib/use-after-save";
import { useApiSubmit } from "@/lib/use-api-submit";

import { categorySpecsQuery, saveProduct } from "../hooks";
import { filledSpecs, type ProductFormValues, toFormValues, withCategorySpecs, withSkus } from "../product-form-values";
import { DocumentSection } from "./document-section";
import { ImageSection } from "./image-section";
import { ProductSidePanel } from "./product-side-panel";
import { SpecSection } from "./spec-section";
import { VariantSection } from "./variant-section";

type Props = { product?: AdminProduct; initial: ProductFormValues; definitions: SpecDef[]; onCreated: () => void };

/** Một trang dài, không chia bước: người nhập hàng lặp lại việc này hàng chục lần nên cần thấy hết và đi bằng phím Tab. */
export function ProductForm({ product, initial, definitions, onCreated }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const canWrite = useCan("product.write");
  const form = useForm<ProductFormValues>({ defaultValues: initial });
  const { register, handleSubmit, setError, clearErrors, setValue, getValues, reset, control, formState } = form;
  const { errors, isSubmitting, isDirty } = formState;
  const { formError, submit } = useApiSubmit(setError);
  const afterSave = useAfterSave(["admin", "products"]);
  useLeaveWarning(isDirty && !isSubmitting);

  const save = (status: ProductFormValues["status"]) => {
    // Lỗi của cả danh sách như "phải có ảnh" không gắn với ô nào nên không tự mất, còn nó thì handleSubmit không gửi
    clearErrors();
    return handleSubmit((values) =>
      submit(async () => {
        const { specs, positions } = filledSpecs(values.specs, definitions);
        const images = values.images.map((image, sortOrder) => ({ ...image, sortOrder }));
        const saved = await saveProduct({ ...values, status, specs, images, variants: withSkus(values.code, values.variants) }, product?.id).catch((error: unknown) => {
          throw error instanceof ApiError ? withFormPositions(error, positions) : error;
        });
        await afterSave();
        toast.success(status === "ACTIVE" ? "Đã lưu, khách đã thấy bản mới" : "Đã lưu");
        if (!product) {
          router.replace(`/admin/san-pham/${saved.id}`);
          return onCreated();
        }
        queryClient.setQueryData(["admin", "product", saved.id], saved);
        const needed = await queryClient.ensureQueryData(categorySpecsQuery(saved.categoryId));
        const next = toFormValues(saved);
        reset({ ...next, specs: withCategorySpecs(next.specs, needed) });
      }),
    )();
  };

  const changeCategory = async (categoryId: number | undefined) => {
    const needed = await queryClient.ensureQueryData(categorySpecsQuery(categoryId)).catch(() => []);
    setValue("specs", withCategorySpecs(getValues("specs"), needed), { shouldDirty: true });
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void save(getValues("status"));
        }}
        noValidate
      >
        <fieldset disabled={!canWrite} className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <div className="flex min-w-0 flex-col gap-3">
            <FormError>{formError}</FormError>
            <Section title="Thông tin chung">
              <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
                <TextField label="Tên sản phẩm" required className="sm:col-span-2" error={errors.name?.message} {...register("name")} />
                <TextField label="Mã sản phẩm" required hint="Chữ không dấu, số và . _ / -" error={errors.code?.message} {...register("code")} />
                <TextField label="Đơn vị" required error={errors.unit?.message} {...register("unit")} />
                <TextAreaField label="Mô tả ngắn" className="sm:col-span-2" error={errors.shortDescription?.message} {...register("shortDescription")} />
                <div className="sm:col-span-2">
                  <Controller
                    control={control}
                    name="descriptionHtml"
                    render={({ field }) => <RichTextEditor label="Mô tả chi tiết" value={field.value ?? ""} onChange={field.onChange} error={errors.descriptionHtml?.message} />}
                  />
                </div>
              </div>
            </Section>
            <ImageSection />
            <VariantSection product={product} />
            <SpecSection definitions={definitions} />
            <DocumentSection />
          </div>
          <ProductSidePanel onCategoryChange={changeCategory} />
        </fieldset>
        {canWrite && (
          <div className="sticky bottom-0 z-20 mt-3 flex flex-wrap items-center gap-2 rounded-lg border bg-card p-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Đang lưu" : "Lưu"}
            </Button>
            {product?.status !== "ACTIVE" && (
              <Button variant="outline" disabled={isSubmitting} onClick={() => void save("ACTIVE")}>
                Lưu và đăng bán
              </Button>
            )}
            {product && (
              <span className="ml-auto flex gap-4">
                <Link href={`/admin/san-pham/moi?tu=${product.id}`} className={buttonVariants({ variant: "link", size: "inline" })}>
                  Nhân bản
                </Link>
                {product.status !== "DRAFT" && (
                  <a href={`/san-pham/${product.slug}`} target="_blank" className={buttonVariants({ variant: "link", size: "inline" })}>
                    Xem ở cửa hàng
                  </a>
                )}
              </span>
            )}
          </div>
        )}
      </form>
    </FormProvider>
  );
}

/** Ô thông số để trống không gửi đi, nên "specs[0]" của backend có thể là ô thứ ba trên form. */
function withFormPositions(error: ApiError, positions: number[]) {
  const fields = error.fields?.map((f) => ({ ...f, field: f.field.replace(/^specs\[(\d+)\]/, (_, i) => `specs[${positions[Number(i)]}]`) }));
  return new ApiError(error.status, error.code, error.message, fields, error.details, error.traceId);
}

/** Trình duyệt hỏi lại khi đóng thẻ lúc chưa lưu. */
function useLeaveWarning(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isActive]);
}
