import type { ReactNode } from "react";

import { Table } from "@/components/ui/table";
import type { StockDoc } from "@/lib/api-types";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { Difference } from "./line-table";

/** Phiếu đã hoàn tất, đã huỷ, tồn đầu kỳ, hoặc người xem không có quyền sửa. */
export function StockDocView({ doc }: { doc: StockDoc }) {
  const isStocktake = doc.type === "STOCKTAKE";
  // Chuyển, kiểm, huỷ không có giá; phiếu tồn đầu kỳ thì chỉ người được xem giá vốn mới thấy
  const isPriced = doc.items.some((item) => item.unitCost !== null);
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      <Table>
        <thead>
          <tr>
            <th scope="col">Hàng</th>
            <th scope="col" className="text-right!">{isStocktake ? "Đếm được" : "Số lượng"}</th>
            {isStocktake && <th scope="col" className="text-right!">Hệ thống</th>}
            {isStocktake && <th scope="col" className="text-right!">Lệch</th>}
            {isPriced && <th scope="col" className="text-right!">Giá nhập</th>}
            {isPriced && <th scope="col" className="text-right!">Thành tiền</th>}
          </tr>
        </thead>
        <tbody>
          {doc.items.map((item) => (
            <tr key={item.variantId}>
              <td>
                <b className="font-medium">{item.sku}</b>
                <span className="block text-[13px] text-muted-foreground">
                  {item.productName}
                  {item.variantName && `, ${item.variantName}`}
                </span>
              </td>
              <td className="text-right tabular-nums">{formatNumber(item.quantity)}</td>
              {isStocktake && <td className="text-right tabular-nums">{formatNumber(item.systemQty ?? 0)}</td>}
              {isStocktake && (
                <td className="text-right">
                  <Difference value={item.quantity - (item.systemQty ?? 0)} />
                </td>
              )}
              {isPriced && <td className="text-right whitespace-nowrap tabular-nums">{formatMoney(item.unitCost ?? 0)}</td>}
              {isPriced && <td className="text-right whitespace-nowrap tabular-nums">{formatMoney((item.unitCost ?? 0) * item.quantity)}</td>}
            </tr>
          ))}
        </tbody>
      </Table>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-lg bg-card p-4">
        <Info label={doc.type === "TRANSFER" ? "Kho gửi" : "Kho"}>{doc.warehouseCode}</Info>
        <Info label="Kho nhận">{doc.toWarehouseCode}</Info>
        <Info label="Nhà cung cấp">{doc.supplierName}</Info>
        <Info label="Số hoá đơn">{doc.supplierInvoice}</Info>
        <Info label="Dự kiến về">{doc.expectedAt && formatDate(doc.expectedAt)}</Info>
        <Info label="Người lập">{doc.createdBy}</Info>
        <Info label="Lập lúc">{formatDateTime(doc.createdAt)}</Info>
        <Info label="Người hoàn tất">{doc.completedBy}</Info>
        <Info label="Hoàn tất lúc">{doc.completedAt && formatDateTime(doc.completedAt)}</Info>
        <Info label="Ghi chú">{doc.note}</Info>
        <Info label="Tổng tiền">{isPriced && doc.totalAmount !== null && <b className="text-lg">{formatMoney(doc.totalAmount)}</b>}</Info>
      </dl>
    </div>
  );
}

/** Trường trống thì bỏ cả dòng. */
function Info({ label, children }: { label: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">{children}</dd>
    </>
  );
}
