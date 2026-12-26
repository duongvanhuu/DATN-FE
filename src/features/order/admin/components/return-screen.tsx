"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { type FormEvent, useState } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-button";
import { Photos } from "@/components/ui/photos";
import { QuantityField } from "@/components/ui/quantity-field";
import { Table } from "@/components/ui/table";
import { FormError, TextAreaField } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import type { Return, ReturnDecision } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { useKeepFocus } from "@/lib/use-keep-focus";

import { ReasonForm } from "../../components/reason-form";
import { ReturnBadge } from "../../components/return-list";
import { countReturned, RETURN_REASON } from "../../returns";
import { adminReturnQuery, decideReturn, receiveReturn, useOrderAction } from "../hooks";
import { countAll, expectAll, toReceipt } from "../return-work";

export function ReturnScreen({ code }: { code: string }) {
  const { data: request, error } = useQuery(adminReturnQuery(code));
  const canReceive = useCan("inventory.write");
  const work = useKeepFocus<HTMLDivElement>(request);
  if (error?.code === "NOT_FOUND") return <Notice heading="h2" title={`Không có yêu cầu ${code}`}>Xem lại mã trên gói hàng, hoặc tìm theo số điện thoại của khách ở danh sách.</Notice>;
  if (error && !request) return <FormError>{error.message}</FormError>;
  if (!request) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <b className="text-base">{request.code}</b>
        <ReturnBadge status={request.status} />
        <span className="text-muted-foreground">Gửi lúc {formatDateTime(request.createdAt)}</span>
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div ref={work} tabIndex={-1} className="flex min-w-0 flex-col gap-3 outline-none">
          <NextStep key={request.status} request={request} />
          {/* Form nhận hàng đã liệt kê đủ món */}
          {!(request.status === "APPROVED" && canReceive) && <Items request={request} />}
        </div>
        <aside className="flex min-w-0 flex-col gap-3">
          <Section title="Khách hàng">
            <p>
              <b className="block font-medium">{request.customerName}</b>
              <a href={`tel:${request.customerPhone}`} className="text-link hover:underline">
                {request.customerPhone}
              </a>
            </p>
            <Link href={`/admin/don-hang/${request.orderCode}`} className="mt-2 inline-block text-link hover:underline">
              Đơn {request.orderCode}
            </Link>
          </Section>
          <Section title="Khách nói gì">
            <p className="font-medium">{RETURN_REASON[request.reason]}</p>
            {request.description && <p className="mt-1 break-words whitespace-pre-line">{request.description}</p>}
            <Photos urls={request.imageUrls} />
            {request.imageUrls.length === 0 && <p className="mt-1 text-[13px] text-muted-foreground">Không có ảnh kèm theo.</p>}
          </Section>
          {request.staffNote && (
            <Section title="Đã trả lời khách">
              <p className="break-words whitespace-pre-line">{request.staffNote}</p>
            </Section>
          )}
        </aside>
      </div>
    </>
  );
}

/** Yêu cầu đang chờ ai làm gì. Không có quyền làm việc đó thì chỉ đọc được đang chờ ai. */
function NextStep({ request }: { request: Return }) {
  const canProcess = useCan("order.process");
  const canReceive = useCan("inventory.write");
  const canRefund = useCan("order.refund");
  if (request.status === "REQUESTED") return canProcess ? <DecisionForm code={request.code} /> : <Waiting>Chờ nhân viên bán hàng trả lời khách.</Waiting>;
  if (request.status === "APPROVED") {
    return (
      <>
        {canReceive ? <ReceiptForm request={request} /> : <Waiting>Đã đồng ý, chờ hàng về. Người có quyền sửa kho đếm và ghi nhận hàng.</Waiting>}
        {canProcess && <NeverArrived code={request.code} />}
      </>
    );
  }
  if (request.status === "RECEIVED") {
    return (
      <section aria-label="Hoàn tiền" className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-card p-4">
        <p>
          <b className="block">Hàng đã về kho, cần hoàn {formatMoney(request.refundAmount)}</b>
          <span className="text-[13px] text-muted-foreground">{canRefund ? "Hoàn tiền ở trang đơn." : "Người có quyền hoàn tiền làm tiếp ở trang đơn."} Hoàn đủ thì yêu cầu này tự đóng.</span>
        </p>
        {canRefund && (
          <Link href={`/admin/don-hang/${request.orderCode}`} className={buttonVariants()}>
            Mở đơn để hoàn tiền
          </Link>
        )}
      </section>
    );
  }
  return null;
}

const Waiting = ({ children }: { children: string }) => <p className="rounded-lg bg-card p-4">{children}</p>;

function DecisionForm({ code }: { code: string }) {
  const action = useOrderAction();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string>();
  const decide = (decision: ReturnDecision["decision"]) => {
    if (decision === "REJECT" && !note.trim()) return setError("Nói rõ vì sao không nhận, khách đọc được câu này");
    const staffNote = note.trim() || undefined;
    action.mutate(
      decision === "APPROVE"
        ? { run: () => decideReturn(code, { decision, resolution: "REFUND", staffNote }), done: "Đã báo khách gửi hàng về" }
        : { run: () => decideReturn(code, { decision, staffNote }), done: "Đã báo khách là không nhận trả" },
    );
  };
  return (
    <section aria-label="Trả lời khách" className="flex flex-col gap-3 rounded-lg bg-card p-4">
      <TextAreaField
        label="Lời nhắn cho khách"
        rows={2}
        maxLength={500}
        value={note}
        error={error}
        hint="Đồng ý thì email cho khách đã có sẵn nơi gửi hàng. Không nhận thì phải ghi lý do."
        onChange={(event) => {
          setNote(event.target.value);
          setError(undefined);
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button size="lg" disabled={action.isPending} onClick={() => decide("APPROVE")}>
          Đồng ý nhận hàng
        </Button>
        <Button size="lg" variant="plain" disabled={action.isPending} onClick={() => decide("REJECT")}>
          Không nhận trả
        </Button>
      </div>
    </section>
  );
}

function ReceiptForm({ request }: { request: Return }) {
  const action = useOrderAction();
  const [counted, setCounted] = useState(() => expectAll(request));
  const total = countAll(counted);
  const asked = countAll(expectAll(request));
  const damaged = Object.values(counted).reduce((sum, line) => sum + line.damaged, 0);
  // Ghi rồi là tồn kho đổi ngay và không sửa lại được, nên hỏi lại kèm đúng con số vừa đếm
  const [isAsking, setAsking] = useState(false);
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setAsking(true);
  };
  return (
    <form onSubmit={onSubmit} aria-label="Nhận hàng" className="rounded-lg bg-card p-4">
      <ConfirmDialog
        open={isAsking}
        onClose={() => setAsking(false)}
        title={`Ghi nhận ${formatNumber(total)} cái, trong đó ${formatNumber(damaged)} cái hỏng?`}
        description={`${formatNumber(total - damaged)} cái tốt cộng vào tồn kho ngay. Cả hàng tốt lẫn hàng hỏng đều hoàn tiền cho khách. Ghi rồi thì không sửa lại được.`}
        confirmLabel="Ghi nhận"
        onConfirm={() => action.mutate({ run: () => receiveReturn(request.code, toReceipt(counted)), done: "Đã nhận hàng, còn hoàn tiền cho khách" })}
      />
      <h2 className="text-base font-bold">Nhận hàng về kho</h2>
      <p className="text-[13px] text-muted-foreground">Mở gói, đếm và thử. Hàng tốt cộng vào tồn kho ngay, hàng hỏng thì không, cả hai đều hoàn tiền. Ghi rồi thì không sửa lại được.</p>
      <ul className="mt-3 divide-y border-y">
        {request.items.map(({ orderItemId, sku, productName, variantName, quantity }) => {
          const { total: count, damaged } = counted[orderItemId];
          const change = (patch: { total?: number; damaged?: number }) => {
            const next = { total: count, damaged, ...patch };
            setCounted({ ...counted, [orderItemId]: { ...next, damaged: Math.min(next.damaged, next.total) } });
          };
          return (
            <li key={orderItemId} className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
              <span className="min-w-0 flex-[1_1_180px]">
                <b className="font-medium">{sku}</b>
                <span className="block text-[13px] text-muted-foreground">
                  {productName}
                  {variantName && `, ${variantName}`}. Khách xin trả {formatNumber(quantity)}
                </span>
              </span>
              <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="flex items-center gap-2">
                  Nhận được
                  <QuantityField label={`Nhận được, ${sku}`} value={count} max={quantity} rule={{ minOrderQty: 0, orderMultiple: 1 }} onChange={(value) => change({ total: value })} />
                </span>
                <span className="flex items-center gap-2">
                  hỏng
                  <QuantityField label={`Trong đó hỏng, ${sku}`} value={damaged} max={count} rule={{ minOrderQty: 0, orderMultiple: 1 }} onChange={(value) => change({ damaged: value })} />
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg" disabled={action.isPending || total === 0}>
          Đã nhận hàng
        </Button>
        <span aria-live="polite" className="text-[13px] text-muted-foreground">
          {total === 0 ? "Không nhận được gì thì đóng yêu cầu ở dưới." : total < asked && `Thiếu ${formatNumber(asked - total)} so với khách xin trả, chỉ hoàn tiền phần đã nhận.`}
        </span>
      </div>
    </form>
  );
}

function NeverArrived({ code }: { code: string }) {
  const action = useOrderAction();
  const [isOpen, setOpen] = useState<boolean | null>(null);
  if (!isOpen) {
    return (
      <Button variant="plain" className="self-start" autoFocus={isOpen === false} onClick={() => setOpen(true)}>
        Khách không gửi hàng
      </Button>
    );
  }
  return (
    <div className="rounded-lg bg-card">
      <ReasonForm
        title="Đóng yêu cầu này?"
        description="Khách đọc được lý do. Còn trong hạn trả thì khách gửi yêu cầu khác được."
        suggestions={["Khách không gửi hàng về", "Khách đổi ý, giữ lại hàng"]}
        confirmLabel="Đóng yêu cầu"
        maxLength={500}
        isBusy={action.isPending}
        onConfirm={(staffNote) => action.mutate({ run: () => decideReturn(code, { decision: "REJECT", staffNote }), done: "Đã đóng yêu cầu" })}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

function Items({ request }: { request: Return }) {
  const isReceived = request.status === "RECEIVED" || request.status === "COMPLETED";
  return (
    <section aria-label="Hàng xin trả">
      <Table>
        <thead>
          <tr>
            <th scope="col">Hàng xin trả</th>
            <th scope="col" className="text-right!">Khách xin trả</th>
            {isReceived && <th scope="col" className="text-right!">Kho nhận</th>}
            {isReceived && <th scope="col" className="text-right!">Trong đó hỏng</th>}
          </tr>
        </thead>
        <tbody>
          {request.items.map((item) => (
            <tr key={item.orderItemId} className="align-top">
              <td className="min-w-48">
                <b className="font-medium">{item.sku}</b>
                <span className="block text-[13px] text-muted-foreground">
                  {item.productName}
                  {item.variantName && `, ${item.variantName}`}
                </span>
              </td>
              <td className="text-right tabular-nums">{formatNumber(item.quantity)}</td>
              {isReceived && <td className="text-right tabular-nums">{formatNumber(countReturned(item))}</td>}
              {isReceived && <td className="text-right tabular-nums">{formatNumber(item.damagedQuantity)}</td>}
            </tr>
          ))}
        </tbody>
      </Table>
      {isReceived && (
        <p className="rounded-b-lg border-t bg-card px-3 py-2.5 text-right">
          {request.status === "COMPLETED" ? "Đã hoàn" : "Phải hoàn"} <b className="tabular-nums">{formatMoney(request.refundAmount)}</b>
        </p>
      )}
    </section>
  );
}
