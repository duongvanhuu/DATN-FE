"use client";

import { cn } from "cn";
import Link from "next/link";
import { type ReactNode, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Pager } from "@/components/ui/pager";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { useWarehouses } from "@/features/inventory/admin/hooks";
import { api } from "@/lib/api-client";
import type { ImportJob, ImportRow } from "@/lib/api-types";
import { saveFile } from "@/lib/files";
import { formatDateTime, formatNumber } from "@/lib/format";

import { useImport, useImportAction, useImportRows } from "../hooks";
import { IMPORT_MODE, type ImportMode, rowResult, unchangedRows } from "../import-job";
import { DownloadButton, TemplateDownload } from "./excel-buttons";

/** Một lần nhập. Có địa chỉ riêng, nên đóng trang rồi mở lại vẫn thấy đúng đang tới đâu. */
export function ImportScreen({ importId }: { importId: number }) {
  const { data: job, error } = useImport(importId);
  const warehouse = useWarehouses().data?.find((w) => w.id === job?.warehouseId);
  if (error) return <FormError>{error.message}</FormError>;
  if (!job) return <div className="h-72 animate-pulse rounded-lg bg-card" />;
  return (
    <div className="flex flex-col gap-3">
      <p>
        <b className="text-base break-words">{job.fileName}</b>
        <span className="block text-muted-foreground">
          {IMPORT_MODE[job.mode]}
          {warehouse && `, tồn đầu kỳ vào ${warehouse.name}`}. {job.createdBy} tải lên lúc {formatDateTime(job.createdAt)}.
        </span>
      </p>
      <Stage job={job} />
    </div>
  );
}

function Stage({ job }: { job: ImportJob }) {
  const action = useImportAction(job.id);
  const cancel = (
    <ConfirmButton variant="plain" disabled={action.isPending} title="Huỷ file này?" description="Chưa có gì được ghi vào cửa hàng. Muốn nhập thì phải tải file lên lại." confirmLabel="Huỷ file" onConfirm={() => action.mutate("cancel")}>
      Huỷ file này
    </ConfirmButton>
  );
  switch (job.status) {
    case "UPLOADED":
    case "VALIDATING":
      return (
        <Panel>
          <ProgressBar value={null} label="Đang kiểm tra file" />
          <p className="mt-2">{job.status === "UPLOADED" ? "Đang chờ tới lượt, hệ thống xử lý lần lượt từng file." : "Đang kiểm tra từng dòng."} Chưa có gì được ghi, bạn có thể rời trang rồi quay lại.</p>
          <div className="mt-4">{cancel}</div>
        </Panel>
      );
    case "VALIDATED":
      return <Preview job={job} cancel={cancel} onConfirm={() => action.mutate("confirm")} isPending={action.isPending} />;
    case "IMPORTING":
      return (
        <Panel>
          <ProgressBar value={Math.round((job.processedRows / Math.max(job.totalRows, 1)) * 100)} label="Đang nhập" />
          <p className="mt-2">
            Đã xử lý {formatNumber(job.processedRows)} trên {formatNumber(job.totalRows)} dòng. Bạn có thể rời trang, việc nhập vẫn chạy.
          </p>
        </Panel>
      );
    case "COMPLETED":
      return <Done job={job} />;
    case "FAILED":
      return (
        <Panel>
          <p className="font-medium text-buy">Không dùng được file này: {job.failureReason}</p>
          <p className="mt-1 text-muted-foreground">Chưa có gì được ghi. So với file mẫu rồi tải lên lại.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <TemplateDownload />
            <AnotherFile />
          </div>
        </Panel>
      );
    case "CANCELLED":
      return (
        <Panel>
          <p>Đã huỷ lần nhập này, cửa hàng không có gì thay đổi.</p>
          <div className="mt-4">
            <AnotherFile />
          </div>
        </Panel>
      );
  }
}

function Preview({ job, cancel, onConfirm, isPending }: { job: ImportJob; cancel: ReactNode; onConfirm: () => void; isPending: boolean }) {
  const [showsAll, setShowsAll] = useState(job.errorRows === 0);
  const valid = job.createdCount + job.updatedCount;
  return (
    <>
      <Panel>
        {job.duplicateOfJobId && (
          <p className="mb-3 rounded-md bg-[#fff6dc] px-3 py-2">
            File này giống hệt một file đã nhập trước đó.{" "}
            <Link href={`/admin/nhap-excel/${job.duplicateOfJobId}`} className="text-link hover:underline">
              Xem lần đó
            </Link>
          </p>
        )}
        <Counts job={job} />
        <p className="mt-3 max-w-3xl">
          {valid === 0 && job.errorRows === 0 && "Không có dòng nào cần nhập, mọi thứ đã giống trên web."}
          {valid === 0 && job.errorRows > 0 && "Không có dòng nào nhập được. Tải file đã đánh dấu lỗi, sửa rồi tải lên lại."}
          {valid > 0 && job.errorRows === 0 && "Mọi dòng đều nhập được."}
          {valid > 0 && job.errorRows > 0 && "Dòng lỗi sẽ không được nhập, kể cả dòng đúng nằm cùng sản phẩm với dòng sai. Nhập phần hợp lệ trước cũng được: nhập xong thì tải file lỗi ở màn kết quả, lúc đó chỉ còn dòng chưa vào."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {valid > 0 && (
            <ConfirmButton
              disabled={isPending}
              title={`Nhập ${formatNumber(valid)} dòng?`}
              description={
                <>
                  Thêm mới {formatNumber(job.createdCount)}, cập nhật {formatNumber(job.updatedCount)}
                  {job.errorRows > 0 && `, bỏ lại ${formatNumber(job.errorRows)} dòng lỗi`}. <b className="font-medium text-foreground">Đã bắt đầu thì không dừng được.</b>
                </>
              }
              confirmLabel="Nhập"
              onConfirm={onConfirm}
            >
              Nhập {formatNumber(valid)} dòng hợp lệ
            </ConfirmButton>
          )}
          {job.errorRows > 0 && <ErrorFileButton importId={job.id}>Tải file đã đánh dấu lỗi</ErrorFileButton>}
          {cancel}
        </div>
      </Panel>
      <div>
        {job.errorRows > 0 && (
          <label className="mb-2 flex w-fit items-center gap-2">
            <input type="checkbox" checked={!showsAll} onChange={(e) => setShowsAll(!e.target.checked)} className="size-4 accent-primary" />
            Chỉ xem dòng lỗi
          </label>
        )}
        <Rows key={String(showsAll)} importId={job.id} mode={job.mode} status={showsAll ? undefined : "INVALID"} />
      </div>
    </>
  );
}

function Done({ job }: { job: ImportJob }) {
  return (
    <>
      <Panel>
        <p className="mb-3 font-medium">Đã nhập xong{job.finishedAt && ` lúc ${formatDateTime(job.finishedAt)}`}.</p>
        <Counts job={job} />
        {job.createdCount > 0 && <p className="mt-3 max-w-3xl">Sản phẩm mới còn là bản nháp nếu file không ghi cột Trạng thái. Đăng bán thì phải có ảnh.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {job.errorRows > 0 && <ErrorFileButton importId={job.id}>{`Tải ${formatNumber(job.errorRows)} dòng lỗi để sửa`}</ErrorFileButton>}
          {job.createdCount > 0 && (
            <Link href="/admin/gan-anh" className={buttonVariants({ variant: job.errorRows > 0 ? "plain" : "default" })}>
              Gắn ảnh hàng loạt
            </Link>
          )}
          <Link href="/admin/san-pham?thieu=NO_IMAGE" className={buttonVariants({ variant: "plain" })}>
            Xem sản phẩm thiếu ảnh
          </Link>
          <AnotherFile />
        </div>
      </Panel>
      {job.errorRows > 0 && (
        <>
          <Rows importId={job.id} mode={job.mode} status="INVALID" title="Dòng sai trong file" />
          <Rows importId={job.id} mode={job.mode} status="FAILED" title="Dòng hỏng trong lúc nhập" />
        </>
      )}
    </>
  );
}

const Panel = ({ children }: { children: ReactNode }) => <div className="rounded-lg bg-card p-4 md:p-5">{children}</div>;

const AnotherFile = () => (
  <Link href="/admin/nhap-excel" className={buttonVariants({ variant: "plain" })}>
    Nhập file khác
  </Link>
);

const ErrorFileButton = ({ importId, children }: { importId: number; children: string }) => (
  <DownloadButton download={() => saveFile(api.GET("/admin/imports/{importId}/error-file", { params: { path: { importId } }, parseAs: "blob" }), "dong-loi.xlsx")}>{children}</DownloadButton>
);

function Counts({ job }: { job: ImportJob }) {
  const counts = [
    { label: "Thêm mới", value: job.createdCount },
    { label: "Cập nhật", value: job.updatedCount },
    { label: job.mode === "UPSERT" ? "Không đổi" : "Đã có, bỏ qua", value: unchangedRows(job) },
    { label: "Lỗi", value: job.errorRows, isBad: job.errorRows > 0 },
  ];
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {counts.map(({ label, value, isBad }) => (
        <div key={label}>
          <dt className="text-[13px] text-muted-foreground">{label}</dt>
          <dd className={cn("text-lg font-bold", isBad && "text-buy")}>
            {formatNumber(value)} <span className="text-sm font-normal text-muted-foreground">dòng</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Không có dòng nào thì ẩn luôn, vì sau khi nhập thường chỉ có một trong hai loại lỗi. */
function Rows({ importId, mode, status, title }: { importId: number; mode: ImportMode; status?: ImportRow["status"]; title?: string }) {
  const [page, setPage] = useState(1);
  const { data, error, isPlaceholderData } = useImportRows(importId, status, page);
  if (error) return <FormError>{error.message}</FormError>;
  if (!data) return <div className="h-48 animate-pulse rounded-lg bg-card" />;
  if (data.data.length === 0) return null;
  return (
    <div className={cn(isPlaceholderData && "opacity-60")}>
      {title && <h2 className="mb-2 text-base font-bold">{title}</h2>}
      <Table>
        <thead>
          <tr>
            <th scope="col" className="text-right!">Dòng</th>
            <th scope="col">Mã sản phẩm</th>
            <th scope="col">SKU</th>
            {!status && <th scope="col">Kết quả</th>}
            <th scope="col">Cần sửa</th>
          </tr>
        </thead>
        <tbody>
          {data.data.map((row) => (
            <tr key={row.rowNo} className="align-top">
              <td className="text-right tabular-nums">{row.rowNo}</td>
              <td className="whitespace-nowrap">{row.productCode}</td>
              <td className="whitespace-nowrap">{row.sku}</td>
              {!status && <td className={cn("whitespace-nowrap", row.errors.length > 0 && "text-buy")}>{rowResult(row, mode)}</td>}
              <td className="min-w-64">
                {row.errors.map(({ column, message }, i) => (
                  <span key={i} className="block">
                    <b className="font-medium">{column}</b>: {message}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pager meta={data.meta} onPage={setPage} />
    </div>
  );
}
