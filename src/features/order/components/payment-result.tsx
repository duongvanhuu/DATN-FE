"use client";

import { CircleAlert, CircleCheck, Clock3 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

import { Notice } from "@/components/notice";
import { Button, buttonVariants } from "@/components/ui/button";
import type { CreatePaymentRequest, Order, PaymentStatusResult } from "@/lib/api-types";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";

import { useCreatePayment, useOrder, usePaymentStatus } from "../hooks";
import type { PaymentMethod } from "../checkout";
import { type PaymentView, paymentView } from "../payment-view";
import { type PlacedOrder, savePlacedOrder, usePlacedOrder } from "../placed-order";
import { BankTransfer } from "./bank-transfer";
import { OrderSteps } from "./order-steps";
import { OrderSummary } from "./order-summary";
import { METHODS } from "./payment-section";

type Provider = CreatePaymentRequest["provider"];

const SECOND = 1000;
/** Cổng thanh toán thường báo cho backend trong vài giây. Quá chừng này thì thôi bắt khách ngồi đợi. */
const PATIENCE = 30 * SECOND;

/**
 * Trang sau khi bấm Đặt hàng, cũng là nơi VNPAY, MoMo trả khách về.
 *
 * @param methods các cách cửa hàng đang nhận, để không mời khách đổi sang cách không dùng được
 */
export function PaymentResult({ methods }: { methods: PaymentMethod[] }) {
  const placed = usePlacedOrder();
  const code = useSearchParams().get("don") ?? placed?.code;
  if (placed === undefined) return <Skeleton />;
  if (!code) {
    return (
      <Notice
        title="Chưa biết bạn hỏi đơn nào"
        action={
          <Link href="/" className={buttonVariants()}>
            Về trang chủ
          </Link>
        }
      >
        Trang này mở được ngay sau khi đặt hàng, trên đúng trình duyệt đã đặt. Thông tin đơn cũng đã gửi vào email của bạn.
      </Notice>
    );
  }
  return <Result key={code} code={code} placed={placed?.code === code ? placed : null} methods={methods} />;
}

function Result({ code, placed, methods }: { code: string; placed: PlacedOrder | null; methods: PaymentMethod[] }) {
  const orderKey = { code, token: placed?.accessToken ?? null };
  // Vào từ nút Thanh toán ở trang đơn thì khách chưa ở cổng nào về, không phải ngồi đợi
  const hasWaitedLong = useElapsed(PATIENCE) || placed?.payment.type === "NONE";
  const order = useOrder(orderKey);
  const status = usePaymentStatus(orderKey, (current) => {
    const view = current && paymentView(current, hasWaitedLong);
    return view === "CHECKING" ? 2 * SECOND : view === "BANK_TRANSFER" ? 5 * SECOND : false;
  });
  const gatewayUrl = useOpenGateway(placed);

  const error = order.error ?? status.error;
  if (error) {
    return (
      <Notice
        title="Chưa mở được đơn này"
        action={
          <>
            <Button onClick={() => void Promise.all([order.refetch(), status.refetch()])}>Thử lại</Button>
            <Link href="/" className={buttonVariants({ variant: "plain" })}>
              Về trang chủ
            </Link>
          </>
        }
      >
        {error.status === 401 || error.status === 404 ? "Đơn chỉ mở được bằng tài khoản đã đặt, hoặc trên đúng trình duyệt đã đặt. Thông tin đơn cũng đã gửi vào email của bạn." : error.message}
      </Notice>
    );
  }
  if (gatewayUrl) {
    return (
      <Notice
        title="Đang mở trang thanh toán"
        action={
          <a href={gatewayUrl} className={buttonVariants({ variant: "outline" })}>
            Mở lại nếu chờ lâu
          </a>
        }
      >
        Trả xong bạn sẽ được đưa về lại đây.
      </Notice>
    );
  }
  if (!order.data || !status.data) return <Skeleton />;

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
      <PaymentPanel view={paymentView(status.data, hasWaitedLong)} order={order.data} status={status.data} placed={placed} orderKey={orderKey} methods={methods} />
      <OrderSummary order={order.data} />
    </div>
  );
}

const ICONS = { good: <CircleCheck className="text-primary" />, wait: <Clock3 className="text-[#9a5b00]" />, bad: <CircleAlert className="text-buy" /> };

type PanelProps = { view: PaymentView; order: Order; status: PaymentStatusResult; placed: PlacedOrder | null; orderKey: { code: string; token: string | null }; methods: PaymentMethod[] };

function PaymentPanel({ view, order, status, placed, orderKey, methods }: PanelProps) {
  const total = formatMoney(order.totals.grandTotal);
  const provider = METHODS[status.latest?.provider ?? order.paymentMethod].title;
  // Lấy số của lần trả gần nhất chứ không lấy từ đơn: trang này hỏi lại nó liên tục, nên thấy ngay khi cửa hàng nhận thiếu
  const due = status.latest?.amount ?? order.totals.grandTotal;
  const received = order.totals.grandTotal - due;
  const mailed = order.customerEmail && ` Thông tin đơn đã gửi tới ${order.customerEmail}.`;
  // Nhắc lại đúng câu khách đã thấy ở giỏ hàng, để họ biết khi nào có hàng mà không phải mở đơn ra xem
  const expected =
    order.estimatedDeliveryFrom && order.estimatedDeliveryTo
      ? ` Dự kiến ${order.fulfillmentType === "PICKUP" ? "có hàng" : "nhận hàng"} từ ${formatDate(order.estimatedDeliveryFrom)} tới ${formatDate(order.estimatedDeliveryTo)}.`
      : "";
  const content: Record<PaymentView, { icon: ReactNode; title: string; text: ReactNode }> = {
    DONE: {
      icon: ICONS.good,
      title: "Đặt hàng xong",
      text: (
        <>
          Mã đơn <b>{order.code}</b>.{mailed}
          {expected} {order.totals.grandTotal > 0 && `Bạn chuẩn bị ${total} để trả khi nhận hàng.`}
        </>
      ),
    },
    PAID: {
      icon: ICONS.good,
      title: "Đã nhận được tiền",
      text: (
        <>
          Cửa hàng đã nhận {total} cho đơn <b>{order.code}</b>.{mailed}
          {expected}
        </>
      ),
    },
    BANK_TRANSFER: {
      icon: ICONS.wait,
      title: received > 0 ? `Còn thiếu ${formatMoney(due)}` : "Quét mã để chuyển khoản",
      text: `${received > 0 ? `Cửa hàng đã nhận ${formatMoney(received)}. Bạn chuyển nốt phần còn lại theo mã mới, đừng dùng mã cũ. ` : ""}Tiền về thì trang này tự báo, bạn không cần gửi ảnh chụp. Nhớ ghi đúng nội dung chuyển khoản.`,
    },
    CHECKING: { icon: ICONS.wait, title: `Đang xác nhận với ${provider}`, text: "Thường mất vài giây. Bạn cứ để trang này mở." },
    UNKNOWN: {
      icon: ICONS.wait,
      title: "Chưa có kết quả thanh toán",
      text: (
        <>
          Nếu tài khoản của bạn đã bị trừ tiền thì <b>đừng trả lại lần nữa</b>, cửa hàng sẽ gửi email khi có kết quả. Nếu bạn chưa trả thì mở lại bên dưới.
        </>
      ),
    },
    FAILED: { icon: ICONS.bad, title: "Thanh toán chưa thành công", text: status.latest?.message ?? "Tiền chưa được trừ. Bạn thử lại hoặc đổi cách khác." },
    REVIEW: { icon: ICONS.wait, title: "Cửa hàng đang kiểm tra khoản tiền", text: "Số tiền nhận được không khớp với đơn. Cửa hàng sẽ liên hệ với bạn, bạn không cần trả thêm." },
    CANCELLED: {
      icon: ICONS.bad,
      title: "Đơn đã huỷ",
      text: order.paidAmount > order.refundedAmount ? "Khoản tiền bạn đã trả sẽ được hoàn lại." : "Đơn không còn giữ hàng nữa. Muốn mua thì bạn đặt lại.",
    },
  };
  const { icon, title, text } = content[view];
  return (
    <section className="rounded-lg bg-card p-4 md:p-5">
      <div role="status" className="flex gap-3 [&_svg]:mt-0.5 [&_svg]:size-7 [&_svg]:shrink-0">
        {icon}
        <div>
          <h1 className="text-lg font-bold">{title}</h1>
          <p className="mt-0.5">{text}</p>
        </div>
      </div>
      {view === "BANK_TRANSFER" && <TransferDetails placed={placed} orderKey={orderKey} due={due} />}
      {status.canRetry && (view === "FAILED" || view === "UNKNOWN" || view === "BANK_TRANSFER") && <RetryPayment orderKey={orderKey} methods={methods} dueAt={received > 0 ? null : order.paymentDueAt} current={view === "BANK_TRANSFER" ? "BANK_TRANSFER" : null} />}
      {view !== "CANCELLED" && <OrderSteps status={status.orderStatus} isPickup={order.fulfillmentType === "PICKUP"} />}
      <Link href={orderKey.token ? `/don-hang/${order.code}#${orderKey.token}` : `/tai-khoan/don-hang/${order.code}`} className={buttonVariants({ variant: "link", size: "inline", className: "mt-4" })}>
        Xem chi tiết đơn
      </Link>
    </section>
  );
}

/** Làm theo câu trả lời của backend sau khi tạo lần thanh toán mới. */
function useStartPayment({ code, token }: PanelProps["orderKey"]) {
  const create = useCreatePayment({ code, token });
  return {
    isPending: create.isPending,
    start: (provider: Provider) =>
      create.mutate(provider, {
        onSuccess: (payment) => savePlacedOrder({ code, accessToken: token, payment, shouldOpenGateway: payment.type === "REDIRECT" }),
      }),
  };
}

/** Mã QR chỉ có trong câu trả lời lúc đặt. Mở lại trang ở thẻ khác, hoặc số phải trả đã đổi, thì xin mã mới. */
function TransferDetails({ placed, orderKey, due }: Pick<PanelProps, "placed" | "orderKey"> & { due: number }) {
  const { start, isPending } = useStartPayment(orderKey);
  if (placed?.payment.bankAccount?.amount === due) return <BankTransfer {...placed.payment} />;
  return (
    <Button className="mt-4" disabled={isPending} onClick={() => start("BANK_TRANSFER")}>
      Hiện mã QR và số tài khoản
    </Button>
  );
}

const RETRY_WITH: Provider[] = ["VNPAY", "MOMO", "BANK_TRANSFER"];

function RetryPayment({ orderKey, methods, dueAt, current }: Pick<PanelProps, "orderKey" | "methods"> & { dueAt: string | null; current: Provider | null }) {
  const { start, isPending } = useStartPayment(orderKey);
  const choices = RETRY_WITH.filter((provider) => provider !== current && methods.includes(provider));
  if (choices.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="mb-2 text-[13px] text-muted-foreground">
        {current ? "Hoặc đổi sang" : "Trả lại bằng"}
        {dueAt && `, trước ${formatDateTime(dueAt)}`}:
      </p>
      <div className="flex flex-wrap gap-2">
        {choices.map((provider) => (
          <Button key={provider} variant="outline" disabled={isPending} onClick={() => start(provider)}>
            {METHODS[provider].title}
          </Button>
        ))}
      </div>
    </div>
  );
}

/**
 * Vừa đặt xong bằng VNPAY, MoMo thì mở cổng thanh toán. Mở từ trang này chứ không mở thẳng từ giỏ hàng,
 * để khách bấm Quay lại ở cổng thanh toán thì về đúng tình trạng đơn.
 *
 * @returns địa chỉ đang mở, `null` nếu không phải đi đâu
 */
function useOpenGateway(placed: PlacedOrder | null) {
  const url = placed?.shouldOpenGateway ? placed.payment.url : null;
  useEffect(() => {
    if (!placed || !url) return;
    // Tắt cờ đúng lúc rời trang, không thì khách quay lại sẽ bị đẩy đi tiếp
    const leave = () => savePlacedOrder({ ...placed, shouldOpenGateway: false });
    window.addEventListener("pagehide", leave);
    window.location.assign(url);
    return () => window.removeEventListener("pagehide", leave);
  }, [placed, url]);
  return url;
}

function useElapsed(ms: number) {
  const [isElapsed, setElapsed] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setElapsed(true), ms);
    return () => clearTimeout(timer);
  }, [ms]);
  return isElapsed;
}

const Skeleton = () => <div className="h-[60dvh] animate-pulse rounded-lg bg-card" />;
