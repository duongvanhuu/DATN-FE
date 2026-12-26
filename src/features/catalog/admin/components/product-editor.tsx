"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { FormError } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";

import { categorySpecsQuery, useAdminProduct, useSpecDefinitions } from "../hooks";
import { copyProduct, emptyProduct, toFormValues, withCategorySpecs } from "../product-form-values";
import { BundleEditor } from "./bundle-editor";
import { ProductForm } from "./product-form";
import { ProductLinks } from "./product-links";

/** Tải đủ dữ liệu rồi mới mở form, vì giá trị ban đầu của form chỉ đặt được một lần. */
export function ProductEditor({ productId, copyFrom }: { productId?: number; copyFrom?: number }) {
  const product = useAdminProduct(productId ?? copyFrom);
  const [formNumber, setFormNumber] = useState(1);
  const definitions = useSpecDefinitions();
  const canWrite = useCan("product.write");
  const categorySpecs = useQuery({ ...categorySpecsQuery(product.data?.categoryId), enabled: product.isSuccess });

  const error = product.error ?? definitions.error ?? categorySpecs.error;
  if (error) return <FormError>{error.message}</FormError>;
  if (!product.isSuccess || !definitions.data || !categorySpecs.data) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;

  const values = !product.data ? emptyProduct() : productId ? toFormValues(product.data) : copyProduct(product.data);
  const saved = productId && product.data ? product.data : undefined;
  return (
    <>
      <ProductForm
        // Next giữ trang cũ ẩn trong bộ nhớ. Không đổi key thì lần sau bấm "Thêm sản phẩm" vẫn thấy form vừa lưu
        key={formNumber}
        onCreated={() => setFormNumber(formNumber + 1)}
        product={saved}
        initial={{ ...values, specs: withCategorySpecs(values.specs, categorySpecs.data) }}
        definitions={definitions.data}
      />
      {saved && (
        <>
          <ProductLinks product={saved} canWrite={canWrite} />
          <div className="mt-3">
            <BundleEditor product={saved} canWrite={canWrite} />
          </div>
        </>
      )}
    </>
  );
}
