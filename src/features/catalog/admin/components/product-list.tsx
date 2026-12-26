"use client";

import { cn } from "cn";
import { ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { useCan } from "@/features/account/hooks";
import type { AdminProductRow, BulkProductPatch } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { categoryOptions } from "../category-options";
import { useAdminCategories, useAdminProducts, useBulkPatchProducts, useDeleteProduct } from "../hooks";
import { PRODUCT_STATUS, STATUS_STYLE } from "../product-status";

const STATUSES = ["DRAFT", "ACTIVE", "DISCONTINUED"] as const;
const ISSUES = { LOW_STOCK: "Sắp hết hàng", NO_IMAGE: "Thiếu ảnh", NO_WEIGHT: "Thiếu khối lượng" };

const params = {
  q: parseAsString.withDefault(""),
  categoryId: parseAsInteger,
  status: parseAsStringLiteral(STATUSES),
  issue: parseAsStringLiteral(["LOW_STOCK", "NO_IMAGE", "NO_WEIGHT"] as const),
  page: parseAsInteger.withDefault(1),
};

const SELECT = "h-10 rounded-md border border-input bg-card px-2.5";

export function ProductList() {
  const canWrite = useCan("product.write");
  const [filter, setFilter] = useQueryStates(params, { history: "push", urlKeys: { categoryId: "danh-muc", status: "trang-thai", issue: "thieu", page: "trang" } });
  const change = (patch: Partial<typeof filter>) => void setFilter({ page: null, ...patch });
  const { data, error, isPlaceholderData } = useAdminProducts({
    q: filter.q || undefined,
    categoryId: filter.categoryId ?? undefined,
    status: filter.status ?? undefined,
    issue: filter.issue ?? undefined,
    page: filter.page,
    size: 20,
  });
  const categories = categoryOptions(useAdminCategories().data ?? []);
  const [selected, setSelected] = useState<number[]>([]);

  const rows = data?.data ?? [];
  const isAllSelected = rows.length > 0 && rows.every((row) => selected.includes(row.id));

  return (
    <>
      <form
        className="mb-3 flex flex-wrap gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          change({ q: String(new FormData(event.currentTarget).get("q") ?? "").trim() });
        }}
      >
        <input key={filter.q} name="q" type="search" defaultValue={filter.q} placeholder="Tên, mã, SKU, mã nhà sản xuất" aria-label="Tìm sản phẩm" className={cn(SELECT, "min-w-0 flex-[1_1_240px]")} />
        <select aria-label="Danh mục" value={filter.categoryId ?? ""} onChange={(e) => change({ categoryId: Number(e.target.value) || null })} className={cn(SELECT, "max-w-60")}>
          <option value="">Mọi danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <select aria-label="Trạng thái" value={filter.status ?? ""} onChange={(e) => change({ status: STATUSES.find((s) => s === e.target.value) ?? null })} className={SELECT}>
          <option value="">Mọi trạng thái</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {PRODUCT_STATUS[s]}
            </option>
          ))}
        </select>
        <select
          aria-label="Cần bổ sung"
          value={filter.issue ?? ""}
          onChange={(e) => change({ issue: params.issue.parse(e.target.value) })}
          className={SELECT}
        >
          <option value="">Đủ hay thiếu</option>
          {Object.entries(ISSUES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <Button type="submit" variant="outline">
          Tìm
        </Button>
      </form>
      <FormError className="mb-3">{error?.message}</FormError>
      {canWrite && selected.length > 0 && <BulkBar ids={selected} categories={categories} onDone={() => setSelected([])} />}
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data && rows.length === 0 && <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title="Không có sản phẩm nào khớp" />}
      {data && rows.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Table>
            <thead>
              <tr>
                {canWrite && (
                  <th scope="col" className="w-8">
                    <input type="checkbox" aria-label="Chọn cả trang" checked={isAllSelected} onChange={() => setSelected(isAllSelected ? [] : rows.map((row) => row.id))} className="size-4 accent-primary" />
                  </th>
                )}
                <th scope="col" colSpan={2}>Sản phẩm</th>
                <th scope="col">Danh mục</th>
                <th scope="col" className="text-right!">Giá</th>
                <th scope="col" className="text-right!">Có thể bán</th>
                <th scope="col">Trạng thái</th>
                <th scope="col">Sửa lần cuối</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <ProductRow
                  key={row.id}
                  row={row}
                  checkbox={
                    canWrite && (
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`Chọn ${row.name}`}
                          checked={selected.includes(row.id)}
                          onChange={() => setSelected(selected.includes(row.id) ? selected.filter((id) => id !== row.id) : [...selected, row.id])}
                          className="size-4 accent-primary"
                        />
                      </td>
                    )
                  }
                />
              ))}
            </tbody>
          </Table>
          <Pager meta={data.meta} onPage={(page) => void setFilter({ page })} />
        </div>
      )}
    </>
  );
}

/** Ảnh hỏng hoặc chưa có thì hiện một ô xám có biểu tượng, không để trình duyệt vẽ hình ảnh vỡ. */
function Thumb({ src }: { src: string | null }) {
  const [isBroken, setBroken] = useState(false);
  if (src && !isBroken) return <Image src={src} alt="" width={44} height={44} onError={() => setBroken(true)} className="size-11 rounded-sm border object-contain" />;
  return (
    <span title={src ? "Ảnh không tải được" : "Chưa có ảnh"} className="flex size-11 items-center justify-center rounded-sm border bg-muted text-muted-foreground">
      <ImageOff size={18} aria-hidden />
      <span className="sr-only">{src ? "Ảnh không tải được" : "Chưa có ảnh"}</span>
    </span>
  );
}

function ProductRow({ row, checkbox }: { row: AdminProductRow; checkbox: ReactNode }) {
  return (
    <tr className="hover:bg-muted/60">
      {checkbox}
      <td className="w-14 pr-0!">
        <Thumb key={row.imageUrl} src={row.imageUrl} />
      </td>
      <td className="min-w-64">
        <Link href={`/admin/san-pham/${row.id}`} className="font-medium text-link hover:underline">
          {row.name}
        </Link>
        <span className="block text-[13px] text-muted-foreground">
          {row.code}
          {row.variantCount > 1 && `, ${row.variantCount} loại`}
        </span>
      </td>
      <td className="whitespace-nowrap">{row.categoryName}</td>
      <td className="text-right whitespace-nowrap tabular-nums">{row.priceFrom === row.priceTo ? formatMoney(row.priceFrom) : `${formatMoney(row.priceFrom)} tới ${formatMoney(row.priceTo)}`}</td>
      <td className={cn("text-right tabular-nums", row.available === 0 && "font-medium text-buy")}>{formatNumber(row.available)}</td>
      <td>
        <span className={cn("rounded-sm px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", STATUS_STYLE[row.status])}>{PRODUCT_STATUS[row.status]}</span>
      </td>
      <td className="whitespace-nowrap text-muted-foreground">{formatDateTime(row.updatedAt)}</td>
    </tr>
  );
}

function BulkBar({ ids, categories, onDone }: { ids: number[]; categories: ReturnType<typeof categoryOptions>; onDone: () => void }) {
  const patch = useBulkPatchProducts();
  const remove = useDeleteProduct();
  const [failures, setFailures] = useState<string[]>([]);

  const apply = (change: Omit<BulkProductPatch, "ids">) =>
    patch.mutate(
      { ids, ...change },
      {
        onSuccess: ({ succeeded, failed, results }) => {
          if (succeeded > 0) toast.success(`Đã đổi ${succeeded} sản phẩm`);
          setFailures(results.filter((r) => !r.success).map((r) => `${r.key}: ${r.message}`));
          if (failed === 0) onDone();
        },
      },
    );

  return (
    <div className="mb-3 rounded-lg border border-primary bg-primary-soft px-3 py-2">
      <div className="flex flex-wrap items-center gap-2">
        <b className="mr-1">Đã chọn {ids.length}</b>
        <select aria-label="Đổi trạng thái" value="" disabled={patch.isPending} onChange={(e) => apply({ status: STATUSES.find((s) => s === e.target.value) })} className={SELECT}>
          <option value="">Đổi trạng thái</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {PRODUCT_STATUS[s]}
            </option>
          ))}
        </select>
        <select aria-label="Chuyển danh mục" value="" disabled={patch.isPending} onChange={(e) => apply({ categoryId: Number(e.target.value) })} className={cn(SELECT, "max-w-60")}>
          <option value="">Chuyển danh mục</option>
          {categories
            .filter((c) => c.isLeaf)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
        </select>
        {ids.length === 1 && (
          <ConfirmButton
            variant="plain"
            title="Xoá sản phẩm này?"
            description="Chỉ xoá được sản phẩm chưa có đơn. Đã có đơn thì chuyển sang Ngừng bán."
            confirmLabel="Xoá"
            onConfirm={() => remove.mutate(ids[0], { onSuccess: onDone })}
          >
            Xoá
          </ConfirmButton>
        )}
        <button type="button" onClick={onDone} className={buttonVariants({ variant: "link", size: "inline", className: "ml-auto" })}>
          Bỏ chọn
        </button>
      </div>
      {failures.length > 0 && (
        <ul className="mt-2 text-buy">
          {failures.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
