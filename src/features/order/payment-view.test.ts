import { describe, expect, it } from "vitest";

import type { PaymentInfo, PaymentStatusResult } from "@/lib/api-types";

import { paymentView } from "./payment-view";

const status = (latest: Partial<PaymentInfo> | null, patch: Partial<PaymentStatusResult> = {}): PaymentStatusResult => ({
  orderCode: "DH1",
  orderStatus: "PENDING_PAYMENT",
  paymentStatus: "UNPAID",
  latest: latest && { provider: "VNPAY", status: "PENDING", amount: 157000, message: null, paidAt: null, ...latest },
  canRetry: true,
  ...patch,
});

describe("paymentView", () => {
  it.each([
    ["COD needs nothing more", status({ provider: "COD" }), "DONE"],
    ["free order has no payment", status(null), "DONE"],
    ["money arrived", status({ status: "SUCCEEDED" }, { paymentStatus: "PAID" }), "PAID"],
    ["back from the gateway before the IPN", status({}), "CHECKING"],
    ["gateway refused", status({ status: "FAILED" }), "FAILED"],
    ["payment link expired", status({ status: "EXPIRED" }), "FAILED"],
    ["waiting for a transfer", status({ provider: "BANK_TRANSFER" }), "BANK_TRANSFER"],
    ["wrong amount arrived", status({ provider: "BANK_TRANSFER", status: "REVIEW" }), "REVIEW"],
    ["cancelled wins over everything", status({ status: "SUCCEEDED" }, { orderStatus: "CANCELLED", paymentStatus: "PAID" }), "CANCELLED"],
  ])("%s", (_why, input, expected) => {
    expect(paymentView(input, false)).toBe(expected);
  });

  it("stops saying 'checking' after a while, but only for gateways", () => {
    expect(paymentView(status({}), true)).toBe("UNKNOWN");
    expect(paymentView(status({ provider: "BANK_TRANSFER" }), true)).toBe("BANK_TRANSFER");
  });
});
