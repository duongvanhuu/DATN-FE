"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, useQueryState } from "nuqs";

import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import type { ImportJob } from "@/lib/api-types";
import { formatDateTime, formatNumber } from "@/lib/format";

import { useImports } from "../hooks";
import { IMPORT_STATUS } from "../import-job";

export function ImportHistory() {
  const [page, setPage] = useQueryState("trang", parseAsInteger.withDefault(1));
  const { data, error, isPlaceholderData } = useImports(page);
  return (
    <section>
      <h2 className="mt-5 mb-2 text-base font-bold">Các lần đã nhập</h2>
      <FormError>{error?.message}</FormError>
      {!data && !error && <div className="h-48 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && <p className="rounded-lg bg-card p-4 text-muted-foreground">Chưa nhập file nào.</p>}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Table>
            <thead>
              <tr>
                <th scope="col">File</th>
                <th scope="col">Lúc</th>
                <th scope="col">Người nhập</th>
                <th scope="col">Trạng thái</th>
                <th scope="col" className="text-right!">Thêm mới</th>
                <th scope="col" className="text-right!">Cập nhật</th>
                <th scope="col" className="text-right!">Lỗi</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((job) => (
                <JobRow key={job.id} job={job} />
              ))}
            </tbody>
          </Table>
          <Pager meta={data.meta} onPage={(next) => void setPage(next)} />
        </div>
      )}
    </section>
  );
}

function JobRow({ job }: { job: ImportJob }) {
  // Trước khi nhập xong, hai số này mới là dự kiến
  const isDone = job.status === "COMPLETED";
  return (
    <tr>
      <td className="min-w-48 break-words">
        <Link href={`/admin/nhap-excel/${job.id}`} className="font-medium text-link hover:underline">
          {job.fileName}
        </Link>
      </td>
      <td className="whitespace-nowrap">{formatDateTime(job.createdAt)}</td>
      <td className="whitespace-nowrap">{job.createdBy}</td>
      <td className={cn("whitespace-nowrap", job.status === "FAILED" && "text-buy", job.status === "VALIDATED" && "font-medium")}>{IMPORT_STATUS[job.status]}</td>
      <td className="text-right tabular-nums">{isDone && formatNumber(job.createdCount)}</td>
      <td className="text-right tabular-nums">{isDone && formatNumber(job.updatedCount)}</td>
      <td className="text-right tabular-nums">{(isDone || job.status === "VALIDATED") && formatNumber(job.errorRows)}</td>
    </tr>
  );
}
