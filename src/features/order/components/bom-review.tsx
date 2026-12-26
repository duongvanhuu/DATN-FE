"use client";

import { useIsMutating } from "@tanstack/react-query";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ComponentType, useState } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { QuantityField } from "@/components/ui/quantity-field";
import type { Bom, BomLine, CartLine, ProductCard } from "@/lib/api-types";
import { formatMoney, formatNumber } from "@/lib/format";

import { countItems, type LineStatus, MAX_CART_ITEMS, needsPick, reviewOrder, statusOf } from "../bom";
import { bomKey, useBom, useUpdateBomLine } from "../boms";
import { useAddBomToCart } from "../hooks";

/** Ô chọn món cho một dòng. Trang ở `app/` đưa vào, vì khối này không được gọi khối catalog. */
type Chooser = ComponentType<{ current: Pick<ProductCard, "slug" | "name"> | null; candidates: ProductCard[]; disabled: boolean; onPick: (variantId: number) => void }>;

const STATUS: Record<LineStatus, { label: string; className: string }> = {
  EXACT: { label: "Đúng mã", className: "bg-primary-soft text-primary" },
  PARTIAL: { label: "Gần giống, hãy xem lại", className: "bg-highlight font-medium" },
  NONE: { label: "Chưa có món", className: "bg-buy-soft text-[#b0170e]" },
  GONE: { label: "Hãy chọn món khác", className: "bg-buy-soft text-[#b0170e]" },
  MANUAL: { label: "Bạn đã chọn", className: "bg-primary-soft text-primary" },
};

/** Số khách cần thì nhập tuỳ ý, số phải mua do backend làm tròn theo quy cách bán. */
const ANY_QUANTITY = { minOrderQty: 1, orderMultiple: 1 };
const MAX_QUANTITY = 100_000;

export function BomReview({ id, Chooser }: { id: number; Chooser: Chooser }) {
  const { data: bom, error, refetch } = useBom(id);
  if (bom) return <Review bom={bom} Chooser={Chooser} />;
  if (!error) return <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
  if (error.status === 404 || error.status === 400) {
    return (
      <Notice
        title="Không có danh sách này"
        action={
          <Link href="/tai-khoan/bom" className={buttonVariants()}>
            Xem các danh sách của bạn
          </Link>
        }
      >
        Có thể bạn đã xoá nó, hoặc nó thuộc tài khoản khác.
      </Notice>
    );
  }
  return (
    <Notice title="Chưa mở được danh sách" action={<Button onClick={() => void refetch()}>Thử lại</Button>}>
      {error.message}
    </Notice>
  );
}

function Review({ bom, Chooser }: { bom: Bom; Chooser: Chooser }) {
  // Xếp một lần lúc mở. Xếp lại sau mỗi lần chọn thì dòng vừa sửa nhảy đi chỗ khác, khách mất dấu
  const [order] = useState(() => reviewOrder(bom.lines));
  const lines = new Map(bom.lines.map((line) => [line.lineNo, line]));
  const count = (status: LineStatus) => bom.lines.filter((line) => statusOf(line) === status).length;
  const [unsure, missing, gone] = [count("PARTIAL"), count("NONE"), count("GONE")];
  const found = bom.lines.length - missing - gone;
  return (
    <>
      <p className="mb-1 text-[13px]">
        <Link href="/tai-khoan/bom" className="text-link hover:underline">
          Danh sách linh kiện
        </Link>
      </p>
      <h1 className="text-xl font-bold wrap-anywhere">{bom.name}</h1>
      <p className="mt-1 mb-3">
        Tìm được {formatNumber(found)} trong {formatNumber(bom.lines.length)} dòng.
        {unsure > 0 && (
          <>
            {" "}
            <b>{formatNumber(unsure)} dòng chỉ gần giống</b>, bạn xem lại có đúng món không.
          </>
        )}
        {gone > 0 && ` ${formatNumber(gone)} dòng có món đã ngừng bán.`}
        {missing > 0 && ` ${formatNumber(missing)} dòng chưa có món thì không vào giỏ.`}
      </p>
      <ul className="rounded-lg bg-card [&>li:first-child]:rounded-t-lg [&>li:first-child]:border-t-0">
        {order.map((lineNo) => {
          const line = lines.get(lineNo);
          return line && <Line key={lineNo} bomId={bom.id} line={line} Chooser={Chooser} />;
        })}
      </ul>
      <Total bom={bom} found={found} unsure={unsure} />
    </>
  );
}

function Line({ bomId, line, Chooser }: { bomId: number; line: BomLine; Chooser: Chooser }) {
  const update = useUpdateBomLine(bomId);
  const [isChoosing, setChoosing] = useState(false);
  const { lineNo, match, rawCode, rawText, designators, quantity } = line;
  const status = statusOf(line);
  const mustPick = needsPick(status);
  const label = rawCode ?? rawText ?? `dòng ${lineNo}`;
  const pick = (variantId: number) => {
    setChoosing(false);
    update.mutate({ lineNo, variantId });
  };
  return (
    <li
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] gap-x-4 gap-y-2.5 border-t border-l-3 border-l-transparent px-3 py-3.5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_136px]",
        status === "PARTIAL" && "border-l-highlight-dark bg-[#fffaf0]",
      )}
    >
      <div className="min-w-0 wrap-anywhere">
        <p className="text-xs text-muted-foreground">Dòng {lineNo} trong file</p>
        {rawCode && <p className="font-bold">{rawCode}</p>}
        {rawText && <p>{rawText}</p>}
        {designators && (
          <p title={designators} className="line-clamp-2 text-[13px] text-muted-foreground">
            Vị trí: {designators}
          </p>
        )}
      </div>

      <div className="min-w-0">
        <span className={cn("inline-block rounded-sm px-1.5 text-xs leading-5", STATUS[status].className)}>{STATUS[status].label}</span>
        {match && <Match item={match} />}
        <div className="mt-2 flex flex-wrap gap-2 empty:hidden">
          {match && status === "PARTIAL" && (
            <Button size="sm" className="max-md:h-10" disabled={update.isPending} onClick={() => pick(match.variantId)}>
              Đúng món này
            </Button>
          )}
          {!mustPick && !isChoosing && (
            <Button variant="plain" size="sm" className="max-md:h-10" onClick={() => setChoosing(true)}>
              Chọn món khác
            </Button>
          )}
          {!mustPick && isChoosing && (
            <Button variant="plain" size="sm" className="max-md:h-10" onClick={() => setChoosing(false)}>
              Giữ món đang chọn
            </Button>
          )}
          {match && (
            <Button variant="link" size="inline" className="px-1 text-[13px] max-md:min-h-10" disabled={update.isPending} onClick={() => update.mutate({ lineNo, variantId: 0 })}>
              Không mua dòng này
            </Button>
          )}
        </div>
        {(isChoosing || mustPick) && (
          <div className="mt-2.5">
            <Chooser current={match?.variantName && !mustPick ? { slug: match.productSlug, name: match.name } : null} candidates={line.candidates} disabled={update.isPending} onPick={pick} />
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 md:flex-col md:items-end md:justify-start md:gap-1.5">
        <div className="md:text-right">
          <span className="mb-1 block text-xs text-muted-foreground">Số lượng cần</span>
          <QuantityField value={quantity} onChange={(next) => next !== quantity && update.mutate({ lineNo, quantity: next })} rule={ANY_QUANTITY} max={MAX_QUANTITY} label={`Số lượng cần, ${label}`} />
        </div>
        {match && !mustPick && (
          <div className={cn("text-right tabular-nums", update.isPending && "opacity-50")}>
            {match.quantity !== quantity && <p className="text-[13px]">Phải mua {formatNumber(match.quantity)}</p>}
            <b className="text-buy">{formatMoney(match.lineTotal)}</b>
          </div>
        )}
      </div>
    </li>
  );
}

function Match({ item }: { item: CartLine }) {
  const unit = item.unit.toLowerCase();
  return (
    <div className="mt-1.5 flex gap-2.5">
      {item.imageUrl ? <Image src={item.imageUrl} alt="" width={52} height={52} className="size-[52px] shrink-0 rounded-md border object-cover" /> : <span className="size-[52px] shrink-0 rounded-md bg-muted" />}
      <div className="min-w-0">
        <Link href={`/san-pham/${item.productSlug}`} className="line-clamp-2 font-medium hover:text-primary">
          {item.name}
        </Link>
        <p className="text-[13px] text-muted-foreground">{[item.variantName, `mã ${item.sku}`].filter(Boolean).join(", ")}</p>
        <p className="text-[13px] text-muted-foreground">
          {formatMoney(item.unitPrice)}/{unit}
          {item.orderMultiple > 1 && `, bán theo bội số ${formatNumber(item.orderMultiple)}`}
          {item.minOrderQty > item.orderMultiple && `, mua ít nhất ${formatNumber(item.minOrderQty)}`}
        </p>
        {item.issues.map((issue) => (
          <p key={issue.code} className="text-[13px] text-buy">
            {issue.message}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Dính ở đáy màn hình vì danh sách có thể dài vài trăm dòng. Trên điện thoại nằm ngay trên thanh điều hướng. */
function Total({ bom, found, unsure }: { bom: Bom; found: number; unsure: number }) {
  const router = useRouter();
  const add = useAddBomToCart(bom.id);
  const isChanging = useIsMutating({ mutationKey: bomKey(bom.id) }) > 0;
  const items = countItems(bom.lines);
  const isTooMany = items > MAX_CART_ITEMS;
  const button = { variant: "buy", size: "lg", className: "max-md:h-11 max-md:px-4 max-md:text-sm", disabled: found === 0 || isTooMany || isChanging || add.isPending } as const;
  const addAll = () => add.mutate(undefined, { onSuccess: () => router.push("/gio-hang") });
  return (
    <div className="sticky bottom-0 z-20 mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-lg border bg-card px-3 py-2.5 shadow-pop md:px-4 md:py-3 max-md:bottom-[calc(56px+env(safe-area-inset-bottom))]">
      {isTooMany && (
        <p role="status" className="basis-full text-[13px] text-buy">
          Danh sách có {formatNumber(items)} món khác nhau, giỏ hàng chỉ chứa được {MAX_CART_ITEMS}. Bấm “Không mua dòng này” để bỏ bớt {formatNumber(items - MAX_CART_ITEMS)} món.
        </p>
      )}
      <p className={cn("tabular-nums", isChanging && "opacity-50")}>
        Tạm tính {formatNumber(found)} dòng: <b className="text-lg text-buy max-md:block">{formatMoney(bom.estimatedTotal)}</b>
        <span className="block text-[13px] text-muted-foreground max-md:hidden">Chưa gồm phí giao hàng</span>
      </p>
      {unsure > 0 ? (
        <ConfirmButton
          {...button}
          title={`Còn ${formatNumber(unsure)} dòng chỉ gần giống`}
          description="Bạn chưa xác nhận các dòng này. Cho vào giỏ luôn thì nên xem lại ở giỏ hàng trước khi đặt."
          confirmLabel="Vẫn cho vào giỏ"
          onConfirm={addAll}
        >
          Cho tất cả vào giỏ
        </ConfirmButton>
      ) : (
        <Button {...button} onClick={addAll}>
          Cho tất cả vào giỏ
        </Button>
      )}
    </div>
  );
}
