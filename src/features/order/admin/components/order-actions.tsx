"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { ConfirmButton, ConfirmDialog } from "@/components/ui/confirm-button";
import type { AdminOrder, TransitionRequest } from "@/lib/api-types";
import { formatDateTime, formatMoney } from "@/lib/format";

import { ReasonForm } from "../../components/reason-form";
import { ORDER_STATUS } from "../../labels";
import { moveOrder, refuseCancellation, useOrderAction } from "../hooks";
import { handOverQuestion, mainStep } from "../order-flow";
import { ShipmentForm } from "./shipment-form";

type OpenForm = "cancel" | "failed" | "shipment" | null;

/** Một nút lớn cho việc tiếp theo, các việc ít gặp nằm cạnh đó. Form mở ra ngay dưới, không che đơn hàng. */
export function OrderActions({ order }: { order: AdminOrder }) {
  const { code, version, allowedTransitions } = order;
  const action = useOrderAction();
  const [openForm, setOpenForm] = useState<OpenForm>(null);
  // Form đóng lại thì nút đã mở nó nhận lại tiêu điểm, người dùng bàn phím không bị ném về đầu trang
  const [closedForm, setClosedForm] = useState<OpenForm>(null);
  // Bước "đã giao" là xác nhận đã cầm tiền, nên hỏi lại trước khi ghi
  const [isAsking, setAsking] = useState(false);
  const closeForm = () => {
    setClosedForm(openForm);
    setOpenForm(null);
  };
  // Bước cuối xong thì nút bước biến mất. Đưa tiêu điểm về khung này, không để người dùng bàn phím rơi về đầu trang
  const sectionRef = useRef<HTMLElement>(null);
  const hasMoved = useRef(false);
  useEffect(() => {
    if (!hasMoved.current) return;
    // Đợi một nhịp: hộp hỏi lại của bước "đã giao" còn đang đóng và trả tiêu điểm, xét ngay thì chưa biết tiêu điểm có rơi không
    const timer = setTimeout(() => document.activeElement === document.body && sectionRef.current?.focus(), 300);
    return () => clearTimeout(timer);
  }, [order.status]);
  const move = (to: TransitionRequest["to"], reason?: string) => {
    hasMoved.current = true;
    action.mutate({ run: () => moveOrder(code, { to, version, reason: reason || undefined }), done: `${code}: ${ORDER_STATUS[to].toLowerCase()}` }, { onSettled: closeForm });
  };

  const step = mainStep(order);
  const isBusy = action.isPending;
  const canCancel = allowedTransitions.includes("CANCELLED");
  const canFail = allowedTransitions.includes("RETURNED");
  const canComplete = allowedTransitions.includes("COMPLETED");
  if (!step && !canCancel && !canFail && !canComplete && !order.cancelRequestedAt) return null;

  return (
    <section ref={sectionRef} tabIndex={-1} aria-label="Xử lý đơn" className="flex flex-col gap-3 rounded-lg bg-card p-4">
      {order.cancelRequestedAt && (
        <div className="rounded-lg border border-highlight-dark bg-highlight-soft p-3">
          <p>
            <b>Khách xin huỷ đơn</b> lúc {formatDateTime(order.cancelRequestedAt)}. Lý do nằm trong lịch sử đơn. Trả lời khách trước thì mới giao hàng đi được.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {canCancel && (
              <Button variant="buy" size="sm" disabled={isBusy} onClick={() => move("CANCELLED", "Khách xin huỷ")}>
                Đồng ý huỷ
              </Button>
            )}
            <ConfirmButton
              variant="plain"
              size="sm"
              disabled={isBusy}
              title="Không nhận huỷ đơn này?"
              description="Đơn được làm tiếp, khách nhận email báo đơn vẫn giữ."
              confirmLabel="Không nhận huỷ"
              onConfirm={() => action.mutate({ run: () => refuseCancellation(code), done: `Đã báo khách là đơn ${code} vẫn giữ` })}
            >
              Không nhận huỷ
            </ConfirmButton>
          </div>
        </div>
      )}
      {openForm === null && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 empty:hidden">
          {step && (
            // Mọi bước dùng chung một nút, chỉ đổi chữ: khoá mà vẫn giữ tiêu điểm thì bấm Enter liên tiếp qua các bước được
            <Button
              size="lg"
              disabled={isBusy}
              focusableWhenDisabled
              autoFocus={closedForm === "shipment"}
              onClick={() => (step.to === "SHIPMENT" ? setOpenForm("shipment") : step.to === "DELIVERED" ? setAsking(true) : move(step.to))}
            >
              {step.label}
            </Button>
          )}
          <ConfirmDialog open={isAsking} onClose={() => setAsking(false)} {...handOverQuestion(order)} onConfirm={() => move("DELIVERED")} />
          {canComplete && (
            <Button variant="outline" disabled={isBusy} onClick={() => move("COMPLETED")}>
              Hoàn thành
            </Button>
          )}
          {canFail && (
            <Button variant="plain" disabled={isBusy} autoFocus={closedForm === "failed"} onClick={() => setOpenForm("failed")}>
              Giao không được
            </Button>
          )}
          {canCancel && !order.cancelRequestedAt && (
            <Button variant="plain" disabled={isBusy} autoFocus={closedForm === "cancel"} onClick={() => setOpenForm("cancel")}>
              Huỷ đơn
            </Button>
          )}
          {step && <p className="basis-full text-[13px] text-muted-foreground">{step.note}</p>}
          {canComplete && <p className="basis-full text-[13px] text-muted-foreground">Sau 7 ngày thì đơn tự chuyển sang hoàn thành.</p>}
        </div>
      )}
      {openForm === "shipment" && <ShipmentForm order={order} onClose={closeForm} />}
      {openForm === "cancel" && (
        <ReasonForm
          title={`Huỷ đơn ${code}?`}
          description={
            <>
              Hàng đang giữ được nhả ra, mã giảm giá trả lại cho khách. Khách đọc được lý do này trong email. Huỷ rồi thì không mở lại được.
              {order.paidAmount > 0 && ` Khách đã trả ${formatMoney(order.paidAmount)}, sau khi huỷ phải hoàn lại.`}
            </>
          }
          suggestions={["Khách đổi ý, gọi xin huỷ", "Hết hàng", "Không liên lạc được với khách", "Khách đặt trùng đơn"]}
          confirmLabel="Huỷ đơn"
          isBusy={isBusy}
          onConfirm={(reason) => move("CANCELLED", reason)}
          onClose={closeForm}
        />
      )}
      {openForm === "failed" && (
        <ReasonForm
          title="Giao không được, hàng đã về kho?"
          description="Chỉ bấm khi đã cầm lại hàng: số tồn được cộng lại ngay, đơn dừng ở đây và không tính vào doanh thu."
          suggestions={["Khách không nhận hàng", "Không liên lạc được với khách", "Sai địa chỉ"]}
          confirmLabel="Hàng đã về kho"
          isBusy={isBusy}
          required={false}
          onConfirm={(reason) => move("RETURNED", reason)}
          onClose={closeForm}
        />
      )}
    </section>
  );
}
