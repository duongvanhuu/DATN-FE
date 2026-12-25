"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { useCan } from "@/features/account/hooks";
import { api, type ApiError } from "@/lib/api-client";
import { saveFile } from "@/lib/files";

import { categoryOptions } from "../category-options";
import { useAdminCategories } from "../hooks";

/** Nút tải file: đang tạo thì khoá, backend từ chối thì hiện lời báo. */
export function DownloadButton({ children, download }: { children: ReactNode; download: () => Promise<void> }) {
  const { mutate, isPending } = useMutation<void, ApiError>({ mutationFn: download, onError: (error) => toast.error(error.message) });
  return (
    <Button variant="plain" disabled={isPending} onClick={() => mutate()}>
      {isPending ? "Đang tạo file" : children}
    </Button>
  );
}

/** Ở đầu danh sách sản phẩm. Xuất chỉ lọc theo danh mục, nên ghi thẳng tên danh mục lên nút để khỏi tưởng các bộ lọc khác cũng áp dụng. */
export function ExcelButtons() {
  const canImport = useCan("product.import");
  const [categoryId] = useQueryState("danh-muc", parseAsInteger);
  const category = categoryOptions(useAdminCategories().data ?? []).find((c) => c.id === categoryId);
  if (!canImport) return null;
  return (
    <>
      <DownloadButton download={() => saveFile(api.GET("/admin/products/export", { params: { query: { categoryId: category?.id } }, parseAs: "blob" }), "san-pham.xlsx")}>
        {category ? `Xuất Excel: ${category.label.split(" › ").at(-1)}` : "Xuất Excel tất cả"}
      </DownloadButton>
      <Link href="/admin/nhap-excel" className={buttonVariants({ variant: "plain" })}>
        Nhập từ Excel
      </Link>
    </>
  );
}

/** File mẫu, thêm được các cột thông số của một danh mục. */
export function TemplateDownload() {
  const categories = categoryOptions(useAdminCategories().data ?? []).filter((c) => c.isLeaf);
  const [categoryId, setCategoryId] = useState<number | undefined>();
  return (
    <span className="flex flex-wrap gap-2">
      <select aria-label="Thêm cột thông số của danh mục" value={categoryId ?? ""} onChange={(e) => setCategoryId(Number(e.target.value) || undefined)} className="h-10 max-w-72 rounded-md border border-input bg-card px-2.5">
        <option value="">Không thêm cột thông số</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            Thông số của {c.label}
          </option>
        ))}
      </select>
      <DownloadButton download={() => saveFile(api.GET("/admin/imports/template", { params: { query: { categoryId } }, parseAs: "blob" }), "mau-nhap-san-pham.xlsx")}>Tải file mẫu</DownloadButton>
    </span>
  );
}
