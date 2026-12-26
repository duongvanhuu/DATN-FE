"use client";

import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import Link from "next/link";
import { type ReactNode, useState } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Table } from "@/components/ui/table";
import { FormError } from "@/components/ui/text-field";
import { Section } from "@/features/account/components/section";
import { useCan } from "@/features/account/hooks";
import { useWarehouses } from "@/features/inventory/admin/hooks";
import type { AdminOrder, Refund, Return } from "@/lib/api-types";
import { formatDateTime, formatMoney, formatNumber } from "@/lib/format";
import { useKeepFocus } from "@/lib/use-keep-focus";

import { OrderStatus } from "../../components/order-status";
import { OrderMoney } from "../../components/order-summary";
import { OrderTimeline } from "../../components/order-timeline";
import { ReturnBadge } from "../../components/return-list";
import { ATTEMPT_STATUS, PAYMENT_LABELS, PAYMENT_STATUS, SHIPMENT_STATUS } from "../../labels";
import { amountDue, amountToCollect, amountToRefund } from "../../money";
import { adminOrderQuery, cancelShipment, useAdminReturns, useOrderAction } from "../hooks";
import { takeCreated } from "../just-created";
import { amountWithoutCommand } from "../refund-work";
import { OrderActions } from "./order-actions";
import { OrderNote, OrderReceiver } from "./order-edit";
import { OrderInvoice } from "./order-invoice";
import { type OpenPayment, PaymentButtons, PaymentForm } from "./payment-tools";
import { RefundStatus } from "./refund-list";
import { type OpenRefund, RefundButtons, refundDetails, RefundForm, refundMethod, RefundWorkForm } from "./refund-tools";

export function OrderScreen({ code }: { code: string }) {
  const { data: order, error } = useQuery(adminOrderQuery(code));
  const canProcess = useCan("order.process");
  const hasArrived = order?.status === "DELIVERED" || order?.status === "COMPLETED" || order?.status === "RETURNED";
  const returns = useAdminReturns({ q: code, size: 100 }, hasArrived).data?.data ?? [];
  const work = useKeepFocus<HTMLDivElement>(order);
  if (error?.code === "NOT_FOUND") return <Notice heading="h2" title={`Không có đơn ${code}`}>Xem lại mã đơn, hoặc tìm theo số điện thoại của khách ở danh sách.</Notice>;
  if (error && !order) return <FormError>{error.message}</FormError>;
  if (!order) return <div className="h-[70dvh] animate-pulse rounded-lg bg-card" />;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <b
          className="text-base"
          tabIndex={-1}
          ref={(element) => {
            if (element && takeCreated(order.code)) element.focus();
          }}
        >
          {order.code}
        </b>
        <OrderStatus status={order.status} />
        <span className="text-muted-foreground">Đặt lúc {formatDateTime(order.placedAt)}</span>
        <Link href={`/admin/don-hang/in-phieu?ma=${order.code}`} className={buttonVariants({ variant: "link", size: "inline", className: "ml-auto" })}>
          In phiếu đóng gói
        </Link>
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div ref={work} tabIndex={-1} className="flex min-w-0 flex-col gap-3 outline-none">
          {canProcess && <OrderActions order={order} />}
          <RefundNotice order={order} returns={returns} />
          <Items order={order} />
          <Payments order={order} />
          <Refunds refunds={order.refunds} />
          <Returns returns={returns} />
        </div>
        <aside className="flex min-w-0 flex-col gap-3">
          <OrderReceiver order={order} canProcess={canProcess} />
          <OrderInvoice order={order} canProcess={canProcess} />
          <Delivery order={order} canProcess={canProcess} />
          <OrderNote key={order.internalNote} order={order} canProcess={canProcess} />
          <Section title="Lịch sử đơn">
            <OrderTimeline entries={order.timeline} />
          </Section>
        </aside>
      </div>
    </>
  );
}

/** Tiền đã có lệnh hoàn đang chờ thì không mời hoàn thêm, chỉ nói là còn lệnh chưa xong. */
function RefundNotice({ order, returns }: { order: AdminOrder; returns: Return[] }) {
  const canRefund = useCan("order.refund");
  const [isOpen, setOpen] = useState<boolean | null>(null);
  const owed = amountToRefund(order);
  const left = amountWithoutCommand(order);
  if (owed === 0) return null;
  // Hai yêu cầu cùng chờ tiền thì một lệnh hoàn không thuộc riêng yêu cầu nào
  const received = returns.filter(({ status }) => status === "RECEIVED");
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg bg-buy-soft px-3 py-2 text-buy-dark">
        <p>
          Đang giữ thừa của khách <b>{formatMoney(owed)}</b>, {left > 0 ? "cần hoàn lại" : "đã có lệnh hoàn, chờ tiền tới khách"}.{left > 0 && left < owed && ` Còn ${formatMoney(left)} chưa có lệnh hoàn.`}
          {left > 0 && !canRefund && " Báo người có quyền hoàn tiền."}
        </p>
        {canRefund && left > 0 && !isOpen && (
          <Button variant="buy" size="sm" autoFocus={isOpen === false} onClick={() => setOpen(true)}>
            Hoàn tiền
          </Button>
        )}
      </div>
      {canRefund && left > 0 && isOpen && <RefundForm order={order} returnCode={received.length === 1 ? received[0].code : undefined} onClose={() => setOpen(false)} />}
    </>
  );
}

function Refunds({ refunds }: { refunds: Refund[] }) {
  const [open, setOpen] = useState<OpenRefund>(null);
  const [closed, setClosed] = useState<OpenRefund>(null);
  const close = () => {
    setClosed(open);
    setOpen(null);
  };
  if (refunds.length === 0) return null;
  return (
    <Section title="Hoàn tiền">
      <ul className="divide-y">
        {refunds.map((refund) => (
          <li key={refund.id} className="py-2.5 first:pt-0 last:pb-0">
            <span className="flex flex-wrap justify-between gap-x-3">
              <span>
                {refundMethod(refund)} <span className="tabular-nums">{formatMoney(refund.amount)}</span>
              </span>
              <RefundStatus status={refund.status} />
            </span>
            <span className="block text-[13px] break-words text-muted-foreground">
              {formatDateTime(refund.completedAt ?? refund.createdAt)}, {refundDetails(refund)}
            </span>
            <div className="mt-2 empty:hidden">
              {open?.id === refund.id ? <RefundWorkForm refund={refund} work={open.work} onClose={close} /> : <RefundButtons refund={refund} returnTo={closed?.id === refund.id ? closed.work : undefined} onOpen={setOpen} />}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Returns({ returns }: { returns: Return[] }) {
  if (returns.length === 0) return null;
  return (
    <Section title="Trả hàng">
      <ul className="divide-y">
        {returns.map(({ code, status, items, refundAmount }) => (
          <li key={code} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 first:pt-0 last:pb-0">
            <Link href={`/admin/tra-hang/${code}`} className="font-medium text-link hover:underline">
              {code}
            </Link>
            <ReturnBadge status={status} />
            <span className="min-w-0 flex-1 basis-40 text-[13px] text-muted-foreground">{items.map(({ quantity, sku }) => `${formatNumber(quantity)} x ${sku}`).join(", ")}</span>
            {refundAmount > 0 && <span className="tabular-nums">{formatMoney(refundAmount)}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Items({ order }: { order: AdminOrder }) {
  return (
    <section aria-label="Món hàng" className="rounded-lg bg-card">
      <Table>
        <thead>
          <tr>
            <th scope="col">Hàng</th>
            <th scope="col" className="text-right!">Số lượng</th>
            <th scope="col" className="text-right!">Đơn giá</th>
            <th scope="col" className="text-right!">Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id} className="align-top">
              <td className="min-w-48">
                <b className="font-medium">{item.sku}</b>
                <span className="block text-[13px] text-muted-foreground">
                  {item.productName}
                  {item.variantName && `, ${item.variantName}`}
                </span>
              </td>
              <td className="text-right whitespace-nowrap tabular-nums">
                {formatNumber(item.quantity)} {item.unit.toLowerCase()}
              </td>
              <td className="text-right whitespace-nowrap tabular-nums">
                {formatMoney(item.unitPrice)}
                {item.listPrice > item.unitPrice && <s className="block text-[13px] text-muted-foreground">{formatMoney(item.listPrice)}</s>}
              </td>
              <td className="text-right whitespace-nowrap tabular-nums">{formatMoney(item.lineTotal)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="border-t p-4">
        <OrderMoney totals={order.totals} className="ml-auto max-w-xs" />
        {order.grossProfit !== null && (
          <p className="mt-2 text-right text-[13px] text-muted-foreground">
            Lãi gộp của đơn: <span className="tabular-nums">{formatMoney(order.grossProfit)}</span>
            {!!order.itemsWithoutCost && <span className="block text-buy">{order.itemsWithoutCost} món chưa có giá vốn, nên lãi thật thấp hơn số này.</span>}
          </p>
        )}
      </div>
    </section>
  );
}

function Payments({ order }: { order: AdminOrder }) {
  const [open, setOpen] = useState<OpenPayment>(null);
  const [closed, setClosed] = useState<OpenPayment>(null);
  const close = () => {
    setClosed(open);
    setOpen(null);
  };
  const collect = amountToCollect(order);
  const isShort = order.status === "PENDING_PAYMENT" && order.paidAmount > order.refundedAmount;
  return (
    <Section
      title="Thanh toán"
      description={
        <>
          {PAYMENT_LABELS[order.paymentMethod]}. {order.paidAmount > 0 ? `Đã nhận ${formatMoney(order.paidAmount)}` : PAYMENT_STATUS[order.paymentStatus]}
          {order.refundedAmount > 0 && `, đã hoàn ${formatMoney(order.refundedAmount)}`}
          {isShort && `, còn thiếu ${formatMoney(amountDue(order))}`}.{collect > 0 && ` Còn phải thu ${formatMoney(collect)}.`}
          {order.returnedAmount > 0 && ` Hàng khách trả lại trị giá ${formatMoney(order.returnedAmount)}.`}
          {order.paymentDueAt && (isShort ? " Đơn đang giữ tiền của khách nên không tự huỷ." : ` Khách cần trả trước ${formatDateTime(order.paymentDueAt)}, quá hạn thì đơn tự huỷ.`)}
        </>
      }
    >
      {/* Đơn 0 đồng thì không có lần trả nào */}
      {order.paymentAttempts.length > 0 && (
        <ul className="divide-y">
          {order.paymentAttempts.map((payment) => (
            <li key={payment.id} className="py-2.5 first:pt-0 last:pb-0">
              <span className="flex flex-wrap justify-between gap-x-3">
                <span>
                  {PAYMENT_LABELS[payment.provider]} <span className="tabular-nums">{formatMoney(payment.amount)}</span>
                </span>
                <span className={cn("font-medium", payment.status === "SUCCEEDED" && "text-primary", payment.status === "REVIEW" && "text-buy")}>{ATTEMPT_STATUS[payment.status]}</span>
              </span>
              <span className="block text-[13px] break-words text-muted-foreground">
                {[
                  formatDateTime(payment.paidAt ?? payment.createdAt),
                  payment.provider === "BANK_TRANSFER" ? `nội dung chuyển khoản ${payment.merchantRef}` : payment.provider !== "COD" && payment.provider !== "CASH" && `mã gửi cổng ${payment.merchantRef}`,
                  payment.providerTxnId && `mã giao dịch ${payment.providerTxnId}`,
                  payment.bankCode && `ngân hàng ${payment.bankCode}`,
                  payment.responseMessage,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
              <div className="mt-2 empty:hidden">
                {open?.id === payment.id ? <PaymentForm payment={payment} work={open.work} onClose={close} /> : <PaymentButtons payment={payment} returnTo={closed?.id === payment.id ? closed.work : undefined} onOpen={setOpen} />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function Delivery({ order, canProcess }: { order: AdminOrder; canProcess: boolean }) {
  const warehouse = useWarehouses().data?.find((w) => w.id === order.warehouseId);
  const action = useOrderAction();
  const { shipment, shipmentId } = order;
  return (
    <Section title={order.fulfillmentType === "PICKUP" ? "Khách tới lấy" : "Giao hàng"}>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
        <Info label={order.fulfillmentType === "PICKUP" ? "Lấy tại" : "Xuất từ kho"}>{warehouse?.name}</Info>
        {shipment && (
          <>
            <Info label="Bên giao">{shipment.carrier}</Info>
            <Info label="Mã vận đơn">{shipment.trackingCode}</Info>
            <Info label="Tình trạng">{SHIPMENT_STATUS[shipment.status]}</Info>
          </>
        )}
        <Info label="Phí trả bên giao">{order.carrierFee ? formatMoney(order.carrierFee) : null}</Info>
      </dl>
      {canProcess && shipmentId !== null && shipment?.status === "CREATED" && (
        <ConfirmButton
          variant="link"
          size="inline"
          className="mt-3"
          disabled={action.isPending}
          title="Huỷ vận đơn này?"
          description="Đơn vẫn ở bước đã đóng gói. Tạo lại vận đơn khác khi cần sửa cân nặng hay mã của hãng."
          confirmLabel="Huỷ vận đơn"
          onConfirm={() => action.mutate({ run: () => cancelShipment(shipmentId), done: "Đã huỷ vận đơn" })}
        >
          Huỷ vận đơn
        </ConfirmButton>
      )}
    </Section>
  );
}

/** Trường trống thì bỏ cả dòng. */
function Info({ label, children }: { label: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right break-words">{children}</dd>
    </>
  );
}
