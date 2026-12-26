"use client";

import { cn } from "cn";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { formatMoney, formatNumber } from "@/lib/format";

import { difference, type DocErrors, type DocType, type Line, parseCount } from "../stock-doc";

/** Để nhảy tới đúng ô sau khi thêm món hoặc khi ô đó sai. */
export const quantityId = (variantId: number) => `so-luong-${variantId}`;
export const costId = (variantId: number) => `gia-${variantId}`;

type Props = {
  type: DocType;
  lines: Line[];
  errors: DocErrors;
  onChange: (variantId: number, patch: Partial<Line>) => void;
  onRemove: (variantId: number) => void;
  /** Bấm Enter ở ô cuối của dòng */
  onDone: () => void;
};

/** Các món của phiếu đang sửa. Màn hẹp thì mỗi món thành một khối dọc, vì người kiểm kho cầm điện thoại đứng ở kệ. */
export function LineTable({ type, lines, errors, onChange, onRemove, onDone }: Props) {
  const isPurchase = type === "PURCHASE";
  const isStocktake = type === "STOCKTAKE";
  const focusCost = (variantId: number) => document.getElementById(costId(variantId))?.focus();
  return (
    <div className="rounded-lg bg-card">
      <table className="w-full border-collapse text-left max-md:block">
        <thead className="text-[13px] text-muted-foreground max-md:hidden">
          <tr className="[&>th]:px-3 [&>th]:py-2.5 [&>th]:font-medium [&>th]:whitespace-nowrap">
            <th scope="col">Hàng</th>
            {isStocktake && <th scope="col">Kệ</th>}
            {!isPurchase && !isStocktake && <th scope="col" className="text-right">Có thể bán</th>}
            <th scope="col" className="text-right">{isStocktake ? "Đếm được" : "Số lượng"}</th>
            {isPurchase && <th scope="col" className="text-right">Giá nhập</th>}
            {isPurchase && <th scope="col" className="text-right">Thành tiền</th>}
            {isStocktake && <th scope="col" className="text-right">Hệ thống</th>}
            {isStocktake && <th scope="col" className="text-right">Lệch</th>}
            <th scope="col" className="w-10" />
          </tr>
        </thead>
        <tbody className="max-md:block">
          {lines.map((line) => (
            <tr key={line.variantId} className="border-t first:max-md:border-t-0 max-md:grid max-md:grid-cols-[minmax(0,1fr)_auto] max-md:gap-y-2 max-md:p-3 md:align-top md:[&>td]:px-3 md:[&>td]:py-2">
              <td className="md:min-w-48">
                <b className="font-medium">{line.sku}</b>
                <span className="block text-[13px] text-muted-foreground">
                  {line.productName}
                  {line.variantName && `, ${line.variantName}`}
                </span>
              </td>
              {isStocktake && <Cell label="Kệ" className="whitespace-nowrap md:leading-9">{line.binLocation ?? <span className="text-muted-foreground">Chưa ghi</span>}</Cell>}
              {!isPurchase && !isStocktake && (
                <Cell label="Có thể bán" className="text-right tabular-nums md:leading-9">
                  {formatNumber(line.available)}
                </Cell>
              )}
              <Cell label={isStocktake ? "Đếm được" : "Số lượng"} className="text-right">
                <NumberInput
                  id={quantityId(line.variantId)}
                  label={`${isStocktake ? "Số đếm được" : "Số lượng"} của ${line.sku}`}
                  value={line.quantity}
                  error={errors[`${line.variantId}.quantity`]}
                  // Số đếm tự lưu, nên phải đợi gõ xong: đang gõ 948 mà lưu ở số 9 thì hiện sai chênh lệch
                  commitOnBlur={isStocktake}
                  onValue={(quantity) => onChange(line.variantId, { quantity })}
                  onEnter={() => (isPurchase ? focusCost(line.variantId) : onDone())}
                  className="w-28"
                />
              </Cell>
              {isPurchase && (
                <Cell label="Giá nhập" className="text-right">
                  <NumberInput
                    id={costId(line.variantId)}
                    label={`Giá nhập của ${line.sku}`}
                    value={line.unitCost}
                    error={errors[`${line.variantId}.unitCost`]}
                    onValue={(unitCost) => onChange(line.variantId, { unitCost })}
                    onEnter={onDone}
                    className="w-32"
                  />
                </Cell>
              )}
              {isPurchase && (
                <Cell label="Thành tiền" className="text-right whitespace-nowrap tabular-nums md:leading-9">
                  {formatMoney((parseCount(line.quantity) ?? 0) * (parseCount(line.unitCost) ?? 0))}
                </Cell>
              )}
              {isStocktake && (
                <Cell label="Hệ thống" className="text-right tabular-nums md:leading-9">
                  {line.systemQty === null ? <span className="text-muted-foreground">Đếm xong mới hiện</span> : formatNumber(line.systemQty)}
                </Cell>
              )}
              {isStocktake && (
                <Cell label="Lệch" className="text-right md:leading-9">
                  <Difference value={difference(line)} />
                </Cell>
              )}
              <td className="max-md:col-start-2 max-md:row-start-1 max-md:-mt-2 max-md:-mr-2 md:pl-0!">
                <button type="button" aria-label={`Bỏ ${line.sku} khỏi phiếu`} onClick={() => onRemove(line.variantId)} className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-buy">
                  <X size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Trên điện thoại không còn dòng tiêu đề cột, nên mỗi ô tự mang tên của nó. */
const Cell = ({ label, className, children }: { label: string; className?: string; children: ReactNode }) => (
  <td className={cn("max-md:col-span-2 max-md:flex max-md:items-start max-md:justify-between max-md:gap-3", className)}>
    <span className="text-muted-foreground md:hidden">{label}</span>
    <span className="md:contents">{children}</span>
  </td>
);

/** Luôn có chữ hoặc dấu, không chỉ dựa vào màu. */
export function Difference({ value }: { value: number | null }) {
  if (value === null) return null;
  if (value === 0) return <span className="text-muted-foreground">Khớp</span>;
  return (
    <span className={cn("font-medium whitespace-nowrap tabular-nums", value < 0 ? "text-buy" : "text-[#8a5a00]")}>
      {value < 0 ? "Thiếu" : "Thừa"} {formatNumber(Math.abs(value))}
    </span>
  );
}

type InputProps = { id: string; label: string; value: string; error?: string; className: string; commitOnBlur?: boolean; onValue: (text: string) => void; onEnter: () => void };

function NumberInput({ id, label, value, error, className, commitOnBlur, onValue, onEnter }: InputProps) {
  const binding = commitOnBlur
    ? { defaultValue: value, onBlur: (event: { currentTarget: HTMLInputElement }) => event.currentTarget.value !== value && onValue(event.currentTarget.value) }
    : { value, onChange: (event: { currentTarget: HTMLInputElement }) => onValue(event.currentTarget.value) };
  return (
    <>
      <input
        key={commitOnBlur ? value : undefined}
        id={id}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-loi` : undefined}
        inputMode="numeric"
        autoComplete="off"
        {...binding}
        onFocus={(event) => event.currentTarget.select()}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.ctrlKey || event.metaKey) return;
          event.preventDefault();
          onEnter();
        }}
        className={cn("h-9 rounded-md border border-input bg-card px-2.5 text-right text-base tabular-nums md:text-sm", error && "border-buy", className)}
      />
      {error && (
        <span id={`${id}-loi`} className="mt-1 block max-w-52 text-right text-[13px] text-buy md:ml-auto">
          {error}
        </span>
      )}
    </>
  );
}
