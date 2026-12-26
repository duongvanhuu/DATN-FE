"use client";

import { cn } from "cn";
import Link from "next/link";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";

import { EmptyList } from "@/components/ui/empty-list";
import { Pager } from "@/components/ui/pager";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { formatDateTime, formatMoney } from "@/lib/format";

import { useStockDocs } from "../hooks";
import { DOC_STATUS, DOC_STATUSES, DOC_TYPE, DOC_TYPES } from "../stock-doc";
import { DocStatus } from "./doc-status";

const TYPES = [...DOC_TYPES, "OPENING"] as const;
const params = { type: parseAsStringLiteral(TYPES), status: parseAsStringLiteral(DOC_STATUSES), page: parseAsInteger.withDefault(1) };
const SELECT = "h-10 rounded-md border border-input bg-card px-2.5";

export function StockDocList() {
  const [filter, setFilter] = useQueryStates(params, { history: "push", urlKeys: { type: "loai", status: "trang-thai", page: "trang" } });
  const { data, error, isPlaceholderData } = useStockDocs({ type: filter.type ?? undefined, status: filter.status ?? undefined, page: filter.page, size: 30 });
  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2">
        <select aria-label="Loại phiếu" value={filter.type ?? ""} onChange={(e) => void setFilter({ type: params.type.parse(e.target.value), page: null })} className={SELECT}>
          <option value="">Mọi loại phiếu</option>
          {TYPES.map((type) => (
            <option key={type} value={type}>
              {DOC_TYPE[type]}
            </option>
          ))}
        </select>
        <select aria-label="Trạng thái" value={filter.status ?? ""} onChange={(e) => void setFilter({ status: params.status.parse(e.target.value), page: null })} className={SELECT}>
          <option value="">Mọi trạng thái</option>
          {DOC_STATUSES.map((status) => (
            <option key={status} value={status}>
              {DOC_STATUS[status]}
            </option>
          ))}
        </select>
      </div>
      <FormError className="mb-3">{error?.message}</FormError>
      {!data && !error && <div className="h-96 animate-pulse rounded-lg bg-card" />}
      {data?.data.length === 0 && (
        <EmptyList meta={data.meta} onFirstPage={() => void setFilter({ page: null })} title="Không có phiếu nào">
          Số tồn chỉ đổi qua phiếu: nhập hàng, chuyển kho, kiểm kho hoặc xuất huỷ.
        </EmptyList>
      )}
      {data && data.data.length > 0 && (
        <div className={cn(isPlaceholderData && "opacity-60")}>
          <Table>
            <thead>
              <tr>
                <th scope="col">Mã phiếu</th>
                <th scope="col">Loại</th>
                <th scope="col">Trạng thái</th>
                <th scope="col">Kho</th>
                <th scope="col">Nhà cung cấp</th>
                <th scope="col" className="text-right!">Tổng tiền</th>
                <th scope="col">Lập lúc</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((doc) => (
                <tr key={doc.id} className="hover:bg-muted/60">
                  <td className="whitespace-nowrap">
                    <Link href={`/admin/phieu-kho/${doc.id}`} className="font-medium text-link hover:underline">
                      {doc.code}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap">{DOC_TYPE[doc.type]}</td>
                  <td>
                    <DocStatus status={doc.status} />
                  </td>
                  <td className="whitespace-nowrap">{doc.warehouseCode}</td>
                  <td>{doc.supplierName}</td>
                  {/* Chuyển, kiểm, huỷ không có tiền; phiếu tồn đầu kỳ thì chỉ người được xem giá vốn mới thấy */}
                  <td className="text-right whitespace-nowrap tabular-nums">{doc.totalAmount ? formatMoney(doc.totalAmount) : ""}</td>
                  <td className="whitespace-nowrap text-muted-foreground">{formatDateTime(doc.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <Pager meta={data.meta} onPage={(page) => void setFilter({ page })} />
        </div>
      )}
    </>
  );
}
