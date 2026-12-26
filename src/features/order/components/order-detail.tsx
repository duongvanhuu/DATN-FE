"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import { Section } from "@/features/account/components/section";
import type { Order } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

import { type OrderKey, useCancelOrder, useOrder, useReorder } from "../hooks";
import { PAYMENT_STATUS, SHIPMENT_STATUS } from "../labels";
import { amountDue } from "../money";
import { isCancelRequested, orderMessage } from "../order-message";
import { savePlacedOrder, usePlacedOrder } from "../placed-order";
import { OrderStatus } from "./order-status";
import { OrderSteps } from "./order-steps";
import { OrderSummary } from "./order-summary";
import { OrderTimeline } from "./order-timeline";
import { METHODS } from "./payment-section";
import { ReasonForm } from "./reason-form";
import { ReturnForm } from "./return-form";
import { ReturnList } from "./return-list";

const Skeleton = () => <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;

const onHashChange = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

/**
 * Khách vãng lai mở từ email. Mã xem đơn nằm sau dấu #, trình duyệt không gửi phần đó lên server nên nó không lọt vào log.
 * Vừa đặt xong trong thẻ này thì mã có sẵn trong bộ nhớ của thẻ.
 */
export function GuestOrder({ code }: { code: string }) {
  const hash = useSyncExternalStore(
    onHashChange,
    () => window.location.hash.slice(1),
    () => undefined,
  );
  const placed = usePlacedOrder();
  if (hash === undefined || placed === undefined) return <Skeleton />;
  return <OrderDetail code={code} token={hash || (placed?.code === code ? placed.accessToken : null)} />;
}

export function OrderDetail({ code, token = null }: { code: string; token?: string | null }) {
  const { data: order, error, refetch } = useOrder({ code, token });
  if (error && !order) {
    const isHidden = error.status === 401 || error.status === 404;
    return (
      <Notice
        title={isHidden ? "Không mở được đơn này" : "Chưa tải được đơn"}
        action={
          isHidden ? (
            <Link href="/tra-cuu-don" className={buttonVariants()}>
              Tra cứu đơn
            </Link>
          ) : (
            <Button onClick={() => void refetch()}>Thử lại</Button>
          )
        }
      >
        {isHidden ? "Mở lại đúng đường dẫn trong email đặt hàng, hoặc tra bằng mã đơn và số điện thoại." : error.message}
      </Notice>
    );
  }
  if (!order) return <Skeleton />;
  const { shipment } = order;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-3">
        <Progress order={order} orderKey={{ code, token }} />
        <ReturnList order={order} orderKey={{ code, token }} />
        {shipment && shipment.status !== "CANCELLED" && (
          <Section title="Giao hàng" description={[shipment.carrier, shipment.trackingCode && `mã vận đơn ${shipment.trackingCode}`, SHIPMENT_STATUS[shipment.status].toLowerCase()].filter(Boolean).join(", ")} />
        )}
        <Section title="Lịch sử đơn">
          <OrderTimeline entries={order.timeline} />
        </Section>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <OrderSummary order={order} title="Món hàng" />
        <Section title="Thanh toán" description={paymentText(order)} />
        {order.customerNote && <Section title="Lời nhắn của bạn" description={order.customerNote} />}
        <Section
          title="Cần hỏi về đơn này?"
          action={
            <Link href={`/ho-tro?don=${order.code}`} className={buttonVariants({ variant: "plain" })}>
              Gửi câu hỏi
            </Link>
          }
        />
      </div>
    </div>
  );
}

const paymentText = ({ paymentMethod, paymentStatus, refundedAmount }: Order) =>
  `${METHODS[paymentMethod].title}. ${refundedAmount > 0 ? `Cửa hàng đã hoàn lại ${formatMoney(refundedAmount)}` : PAYMENT_STATUS[paymentStatus]}.`;

function Progress({ order, orderKey }: { order: Order; orderKey: OrderKey }) {
  const router = useRouter();
  const cancel = useCancelOrder(orderKey);
  const reorder = useReorder(orderKey);
  const [chosenForm, setOpenForm] = useState<"cancel" | "return" | null>(null);
  // Form đóng lại thì nút đã mở nó nhận lại tiêu điểm, người dùng bàn phím không bị ném về đầu trang
  const [closedForm, setClosedForm] = useState<"cancel" | "return" | null>(null);
  const { code, status, allowedActions } = order;
  const isRequest = allowedActions.includes("REQUEST_CANCEL");
  const canCancel = isRequest || allowedActions.includes("CANCEL");
  const canReturn = allowedActions.includes("RETURN");
  // Đơn vừa đổi nên việc đang mở không làm được nữa thì coi như đã đóng, để các nút khác hiện lại
  const openForm = (chosenForm === "return" && !canReturn) || (chosenForm === "cancel" && !canCancel) ? null : chosenForm;
  const closeForm = () => {
    setClosedForm(openForm);
    setOpenForm(null);
  };

  const pay = () => {
    // Trang kết quả đặt hàng lo việc trả tiền: hiện mã QR, mở cổng, đổi cách trả. Khách vãng lai cần mã xem đơn ở đó
    savePlacedOrder({ code, accessToken: orderKey.token, payment: { type: "NONE", url: null, qrContent: null, bankAccount: null, expiresAt: null }, shouldOpenGateway: false });
    router.push(`/thanh-toan/ket-qua?don=${code}`);
  };

  return (
    <section aria-label="Tình trạng đơn" className="rounded-lg bg-card p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h1 className="text-lg font-bold">Đơn {code}</h1>
        <OrderStatus status={status} />
        <span className="text-[13px] text-muted-foreground">Đặt lúc {formatDateTime(order.placedAt)}</span>
      </div>
      <p className="mt-2">{orderMessage(order)}</p>
      {isCancelRequested(order) && <p className="mt-2 rounded-lg border border-highlight-dark bg-highlight-soft px-3 py-2">Bạn đã xin huỷ đơn, cửa hàng đang xem và sẽ trả lời qua email.</p>}
      {status !== "CANCELLED" && status !== "RETURNED" && <OrderSteps status={status} isPickup={order.fulfillmentType === "PICKUP"} />}
      {openForm === null && (
        <div className="mt-4 flex flex-wrap gap-2 empty:hidden">
          {allowedActions.includes("PAY") && (
            <Button variant="buy" onClick={pay}>
              Thanh toán {formatMoney(amountDue(order))}
            </Button>
          )}
          {allowedActions.includes("REORDER") && (
            <Button variant="outline" disabled={reorder.isPending} onClick={() => reorder.mutate(undefined, { onSuccess: () => router.push("/gio-hang") })}>
              Mua lại
            </Button>
          )}
          {canCancel && (
            <Button variant="plain" autoFocus={closedForm === "cancel"} onClick={() => setOpenForm("cancel")}>
              {isRequest ? "Xin huỷ đơn" : "Huỷ đơn"}
            </Button>
          )}
          {canReturn && (
            <Button variant="plain" autoFocus={closedForm === "return"} onClick={() => setOpenForm("return")}>
              Trả hàng
            </Button>
          )}
        </div>
      )}
      {openForm === "cancel" && (
        <div className="mt-4">
          <ReasonForm
            title={isRequest ? "Xin huỷ đơn" : "Huỷ đơn này?"}
            description={isRequest ? "Cửa hàng đang chuẩn bị hàng, nên đơn chỉ huỷ khi cửa hàng đồng ý." : "Huỷ rồi thì không mở lại được, muốn mua thì đặt đơn mới."}
            suggestions={["Đặt nhầm món hoặc số lượng", "Muốn đổi địa chỉ nhận", "Muốn đổi cách thanh toán", "Không cần nữa"]}
            confirmLabel={isRequest ? "Gửi yêu cầu huỷ" : "Huỷ đơn"}
            isBusy={cancel.isPending}
            onConfirm={(reason) => cancel.mutate(reason, { onSettled: closeForm })}
            onClose={closeForm}
          />
        </div>
      )}
      {openForm === "return" && (
        <div className="mt-4">
          <ReturnForm order={order} orderKey={orderKey} onClose={closeForm} />
        </div>
      )}
    </section>
  );
}
