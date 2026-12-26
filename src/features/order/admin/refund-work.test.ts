import { describe, expect, it } from "vitest";

import type { AdminOrder, AdminPayment, Refund } from "@/lib/api-types";

import { refundReason, refundSources } from "./refund-work";

const payment = (patch: Partial<AdminPayment>): AdminPayment => ({
  id: 1,
  orderCode: "DH261225000001",
  attemptNo: 1,
  provider: "VNPAY",
  status: "SUCCEEDED",
  amount: 130_000,
  merchantRef: "DH261225000001P1",
  providerTxnId: "14226112",
  responseCode: "00",
  responseMessage: null,
  bankCode: null,
  createdAt: "2026-12-25T03:00:00Z",
  paidAt: "2026-12-25T03:01:00Z",
  ...patch,
});

const refund = (patch: Partial<Refund>): Refund => ({
  id: 1,
  orderCode: "DH261225000001",
  paymentId: 1,
  provider: "VNPAY",
  amount: 50_000,
  method: "GATEWAY",
  status: "SUCCEEDED",
  reason: "Khách trả hàng",
  reference: null,
  responseMessage: null,
  createdBy: null,
  createdAt: "2026-12-25T03:00:00Z",
  completedAt: null,
  ...patch,
});

const left = (order: Pick<AdminOrder, "paymentAttempts" | "refunds">) => refundSources(order).map((source) => [source.payment.id, source.left, source.atGateway]);

describe("refundSources", () => {
  it("takes away what is already refunded or on its way, but not what failed", () => {
    const refunds = [refund({}), refund({ id: 2, amount: 20_000, status: "PROCESSING" }), refund({ id: 3, amount: 60_000, status: "FAILED" })];
    expect(left({ paymentAttempts: [payment({})], refunds })).toEqual([[1, 60_000, true]]);
  });

  it("offers the gateway first and skips payments without money left", () => {
    const paymentAttempts = [
      payment({ id: 1, provider: "BANK_TRANSFER", providerTxnId: "FT26359" }),
      payment({ id: 2 }),
      payment({ id: 3, status: "EXPIRED" }),
      payment({ id: 4, amount: 50_000 }),
      // Nhân viên tự gõ mã khi xác nhận, cổng không tìm ra giao dịch này
      payment({ id: 5, providerTxnId: "GD-123" }),
    ];
    expect(left({ paymentAttempts, refunds: [refund({ paymentId: 4 })] })).toEqual([
      [2, 130_000, true],
      [1, 130_000, false],
      [5, 130_000, false],
    ]);
  });
});

it("knows why the money goes back", () => {
  expect(refundReason({ status: "CANCELLED", returnedAmount: 0 })).toBe("Đơn đã huỷ");
  expect(refundReason({ status: "DELIVERED", returnedAmount: 10_000 })).toBe("Khách trả hàng");
  expect(refundReason({ status: "PENDING", returnedAmount: 0 })).toBe("Khách trả thừa tiền");
});
