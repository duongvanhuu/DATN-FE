"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FileDrop } from "@/components/ui/file-drop";
import { FormError, SelectField } from "@/components/ui/text-field";
import { useWarehouses } from "@/features/inventory/admin/hooks";
import type { ApiError } from "@/lib/api-client";
import type { ImportJob } from "@/lib/api-types";
import { formatFileSize } from "@/lib/files";

import { uploadImport } from "../hooks";
import { checkExcelFile, IMPORT_MODE, type ImportMode } from "../import-job";
import { TemplateDownload } from "./excel-buttons";

const MODES: { value: ImportMode; note: string }[] = [
  { value: "CREATE_ONLY", note: "SKU đã có thì bỏ qua, không đụng tới." },
  { value: "UPSERT", note: "SKU đã có thì sửa theo file. Ô để trống giữ nguyên, ghi [xoá] để xoá." },
];

/** Tải lên chỉ để kiểm tra. Bước sau xem trước rồi mới ghi vào database. */
export function ImportUpload() {
  const router = useRouter();
  const warehouses = (useWarehouses().data ?? []).filter((w) => w.isActive);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [mode, setMode] = useState<ImportMode>("CREATE_ONLY");
  const [pickedId, setPickedId] = useState<number | null>(null);
  // Chỉ có một kho thì chọn sẵn. Nhiều kho thì để người ta tự chọn, chọn nhầm là hàng vào sai kho
  const warehouseId = pickedId ?? (warehouses.length === 1 ? warehouses[0].id : 0);

  const upload = useMutation<ImportJob, ApiError, File>({
    mutationFn: (chosen) => uploadImport({ file: chosen, mode, warehouseId: warehouseId || undefined }),
    onSuccess: (job) => {
      setFile(null);
      router.push(`/admin/nhap-excel/${job.id}`);
    },
  });

  return (
    <section className="rounded-lg bg-card p-4 md:p-5">
      <ol className="flex flex-col gap-4 [&>li]:grid [&>li]:gap-x-3 [&>li]:gap-y-2 md:[&>li]:grid-cols-[190px_minmax(0,1fr)]">
        <li>
          <b className="font-medium md:pt-2.5">1. Tải file mẫu, điền hàng</b>
          <div>
            <TemplateDownload />
            <p className="mt-1.5 text-[13px] text-muted-foreground">Mỗi dòng một SKU. Ảnh gắn riêng sau khi nhập.</p>
          </div>
        </li>
        <li>
          <b className="font-medium">2. Chọn cách nhập</b>
          <div className="flex flex-col gap-3">
            <fieldset className="flex flex-col gap-2">
              <legend className="sr-only">Cách nhập</legend>
              {MODES.map(({ value, note }) => (
                <label key={value} className="flex items-start gap-2">
                  <input type="radio" name="mode" checked={mode === value} onChange={() => setMode(value)} className="mt-0.5 size-4 accent-primary" />
                  <span>
                    {IMPORT_MODE[value]}
                    <span className="block text-[13px] text-muted-foreground">{note}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <SelectField label="Kho nhận tồn đầu kỳ" value={warehouseId} onChange={(e) => setPickedId(Number(e.target.value))} hint="Chỉ cần khi file có điền cột Tồn đầu kỳ" className="max-w-80">
              <option value={0}>Không nhập tồn</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </SelectField>
          </div>
        </li>
        <li>
          <b className="font-medium">3. Tải file lên để kiểm tra</b>
          <div className="flex min-w-0 flex-col gap-3">
            <FileDrop
              accept=".xlsx"
              label="File Excel"
              buttonLabel={file ? "Chọn file khác" : "Chọn file"}
              hint=".xlsx, tối đa 5MB và 5.000 dòng"
              error={fileError}
              disabled={upload.isPending}
              onFiles={(files) => {
                if (files.length === 0) return; // bấm Huỷ trong hộp chọn file
                const problem = checkExcelFile(files);
                setFileError(problem);
                setFile(problem ? null : files[0]);
                upload.reset();
              }}
            />
            <FormError>{upload.error && uploadProblem(upload.error)}</FormError>
            <div className="flex flex-wrap items-center gap-3">
              <Button disabled={!file || upload.isPending} onClick={() => file && upload.mutate(file)}>
                {upload.isPending ? "Đang tải lên" : "Tải lên và kiểm tra"}
              </Button>
              <span className="min-w-0 break-words text-muted-foreground">{file ? `${file.name}, ${formatFileSize(file.size)}` : "Bạn được xem trước, chưa có gì bị thay đổi."}</span>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}

const uploadProblem = (error: ApiError) =>
  error.code === "NETWORK_ERROR" ? "Chưa tải lên được. File vừa sửa hoặc đang mở trong Excel thì chọn lại file, còn không thì kiểm tra mạng rồi bấm lại." : (error.fields?.[0]?.message ?? error.message);
