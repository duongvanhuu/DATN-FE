"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SectionHead } from "@/components/section-head";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Button } from "@/components/ui/button";
import { EmptyList } from "@/components/ui/empty-list";
import { FileDrop } from "@/components/ui/file-drop";
import { Pager } from "@/components/ui/pager";
import { FormError } from "@/components/ui/text-field";
import type { BomSummary } from "@/lib/api-types";
import { saveBlob } from "@/lib/files";
import { formatDate, formatNumber } from "@/lib/format";

import { checkBomFile, SAMPLE_BOM } from "../bom";
import { useBoms, useDeleteBom, useUploadBom } from "../boms";

/** Ký tự đầu là dấu BOM của UTF-8, thiếu thì Excel mở ra tiếng Việt bị vỡ. */
const saveSample = () => saveBlob(new Blob(["\uFEFF", SAMPLE_BOM], { type: "text/csv" }), "danh-sach-linh-kien-mau.csv");

/** Tải danh sách linh kiện lên, và các danh sách đã tải trước đây. */
export function BomPanel() {
  return (
    <div className="flex flex-col gap-3">
      <Upload />
      <SavedBoms />
    </div>
  );
}

function Upload() {
  const router = useRouter();
  const upload = useUploadBom();
  const [problem, setProblem] = useState<string | null>(null);
  const failure = upload.error && (upload.error.fields?.[0]?.message ?? upload.error.message);
  return (
    <section className="rounded-lg bg-card p-4 md:p-5">
      <p className="mb-3 max-w-2xl">
        Tải lên file danh sách linh kiện của mạch (BOM) xuất từ KiCad, Altium, EasyEDA, hoặc tự gõ bằng Excel. Cửa hàng tìm món tương ứng, bạn xem lại rồi cho tất cả vào giỏ.
      </p>
      <FileDrop
        accept=".xlsx,.csv"
        label="File danh sách linh kiện"
        buttonLabel={upload.isPending ? "Đang tìm hàng" : "Chọn file"}
        hint=".xlsx hoặc .csv, tối đa 4MB và 800 dòng"
        error={problem ?? failure}
        disabled={upload.isPending}
        onFiles={(files) => {
          if (files.length === 0) return; // bấm Huỷ trong hộp chọn file
          const found = checkBomFile(files);
          setProblem(found);
          upload.reset();
          if (!found) upload.mutate(files[0], { onSuccess: ({ id }) => router.push(`/tai-khoan/bom/${id}`) });
        }}
      />
      <p className="mt-3 text-[13px] text-muted-foreground">
        File cần có cột mã hoặc mô tả, và cột số lượng hoặc vị trí. Chưa có sẵn thì{" "}
        <Button variant="link" size="inline" className="text-[13px]" onClick={saveSample}>
          tải file mẫu
        </Button>{" "}
        về điền.
      </p>
    </section>
  );
}

function SavedBoms() {
  const [page, setPage] = useState(1);
  const { data, error } = useBoms(page);
  if (error && !data) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-40 animate-pulse rounded-lg bg-card" />;
  if (data.data.length === 0) return data.meta.page === 1 ? null : <EmptyList meta={data.meta} onFirstPage={() => setPage(1)} title="Chưa có danh sách nào" />;
  return (
    <section className="rounded-lg bg-card">
      <SectionHead title="Đã tải lên" className="mx-4 pt-4" />
      <ul className="divide-y">
        {data.data.map((bom) => (
          <SavedBom key={bom.id} {...bom} />
        ))}
      </ul>
      <Pager meta={data.meta} onPage={setPage} />
    </section>
  );
}

function SavedBom({ id, name, lineCount, matchedCount, updatedAt }: BomSummary) {
  const remove = useDeleteBom();
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <div className="min-w-0 flex-1">
        <Link href={`/tai-khoan/bom/${id}`} className="font-medium wrap-anywhere text-link hover:underline">
          {name}
        </Link>
        <p className="text-[13px] text-muted-foreground">
          Tìm được {formatNumber(matchedCount)} trong {formatNumber(lineCount)} dòng, sửa ngày {formatDate(updatedAt)}
        </p>
      </div>
      <ConfirmButton variant="link" size="inline" className="max-md:min-h-10" disabled={remove.isPending} title={`Xoá danh sách ${name}?`} description="Hàng đã cho vào giỏ vẫn còn." confirmLabel="Xoá" onConfirm={() => remove.mutate(id)}>
        Xoá
      </ConfirmButton>
    </li>
  );
}
