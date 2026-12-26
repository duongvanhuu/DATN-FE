"use client";

import { cn } from "cn";
import Image from "next/image";

import { Section } from "@/features/account/components/section";
import type { Order, Return } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { type OrderKey, useReturns } from "../hooks";
import { countReturned, RETURN_REASON, RETURN_STATUS, type ReturnStatus } from "../returns";

/** Cùng quy ước màu với `OrderStatus`: vàng chờ cửa hàng, viền chờ khách, xanh là xong. */
const STYLE: Record<ReturnStatus, string> = {
  REQUESTED: "border-highlight-dark bg-highlight",
  APPROVED: "border-link bg-card text-link",
  RECEIVED: "border-highlight-dark bg-highlight",
  COMPLETED: "border-primary bg-primary text-white",
  REJECTED: "border-transparent bg-muted text-muted-foreground",
};

export const ReturnBadge = ({ status }: { status: ReturnStatus }) => (
  <span className={cn("inline-block rounded-sm border px-1.5 py-0.5 text-xs font-medium whitespace-nowrap", STYLE[status])}>{RETURN_STATUS[status]}</span>
);

/** Các yêu cầu trả hàng của một đơn. Chưa có cái nào thì không hiện gì. */
export function ReturnList({ order, orderKey }: { order: Order; orderKey: OrderKey }) {
  const { data } = useReturns(orderKey, order.status === "DELIVERED" || order.status === "COMPLETED" || order.status === "RETURNED");
  if (!data || data.length === 0) return null;
  return (
    <Section title="Trả hàng">
      <ul className="divide-y">
        {data.map((request) => (
          <li key={request.code} className="py-4 first:pt-0 last:pb-0">
            <Request request={request} place={order.returnLocation} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Request({ request, place }: { request: Return; place: Order["returnLocation"] }) {
  const { code, status, staffNote, refundAmount, items } = request;
  const isReceived = status === "RECEIVED" || status === "COMPLETED";
  return (
    <>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <b>{code}</b>
        <ReturnBadge status={status} />
        <span className="text-[13px] text-muted-foreground">Gửi lúc {formatDateTime(request.createdAt)}</span>
      </p>
      {status === "REQUESTED" && <p className="mt-2">Cửa hàng đang xem yêu cầu. Bạn giữ hàng lại, chưa gửi đi vội.</p>}
      {status === "APPROVED" && (
        <div className="mt-2 rounded-lg border border-highlight-dark bg-[#fff8e1] px-3 py-2">
          <p>
            Gửi hàng về, hoặc mang tới{" "}
            {place ? (
              <>
                <b>{place.name}</b>, {place.address}
                {place.phone && `, điện thoại ${place.phone}`}.
              </>
            ) : (
              "cửa hàng."
            )}
          </p>
          <p>
            Ghi mã <b>{code}</b> bên ngoài gói hàng. Cửa hàng nhận và kiểm tra xong thì hoàn tiền.
          </p>
        </div>
      )}
      {isReceived && (
        <p className="mt-2">
          {status === "RECEIVED" ? "Cửa hàng đã nhận hàng và sẽ hoàn " : "Cửa hàng đã nhận hàng và hoàn xong "}
          <b className="tabular-nums">{formatMoney(refundAmount)}</b>.
        </p>
      )}
      {staffNote && (
        <p className="mt-2">
          <span className="text-muted-foreground">{status === "REJECTED" ? "Lý do: " : "Cửa hàng nhắn: "}</span>
          <span className="whitespace-pre-line">{staffNote}</span>
        </p>
      )}
      <ul className="mt-2 text-[13px]">
        {items.map((item) => (
          <li key={item.orderItemId}>
            {formatNumber(item.quantity)} x {item.productName}
            {item.variantName && `, ${item.variantName}`}
            {isReceived && countReturned(item) !== item.quantity && <span className="text-buy">, cửa hàng nhận được {formatNumber(countReturned(item))}</span>}
          </li>
        ))}
        <li className="text-muted-foreground">
          {RETURN_REASON[request.reason]}
          {request.description && `: ${request.description}`}
        </li>
      </ul>
      <Photos urls={request.imageUrls} />
    </>
  );
}

export function Photos({ urls }: { urls: string[] }) {
  if (urls.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {urls.map((url, i) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noreferrer">
            <Image src={url} alt={`Ảnh ${i + 1}, bấm để xem lớn`} width={72} height={72} unoptimized className="size-18 rounded-md border object-cover hover:border-primary" />
          </a>
        </li>
      ))}
    </ul>
  );
}
