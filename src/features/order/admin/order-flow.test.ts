import { describe, expect, it } from "vitest";

import type { AdminOrder } from "@/lib/api-types";

import { amountToCollect, amountToRefund } from "../money";
import { handOverQuestion, isInvoiceDue, mainStep, slipMoney } from "./order-flow";

const totals = { subtotal: 137000, couponDiscount: 0, pointsDiscount: 0, shippingFee: 20000, shippingDiscount: 0, grandTotal: 157000, taxIncluded: 0 };
const shipment = { carrier: "Shop tự giao", trackingCode: null, status: "CREATED", expectedDeliveryAt: null, events: [] } satisfies AdminOrder["shipment"];

const order = (patch: Partial<AdminOrder>) => ({
  status: "PENDING" as const,
  allowedTransitions: [],
  fulfillmentType: "DELIVERY" as const,
  shipment: null,
  paymentMethod: "COD" as const,
  paymentStatus: "UNPAID" as const,
  paidAmount: 0,
  refundedAmount: 0,
  returnedAmount: 0,
  totals,
  ...patch,
});

describe("mainStep", () => {
  it.each<[string, Partial<AdminOrder>, string | undefined]>([
    ["new order", { status: "PENDING", allowedTransitions: ["CONFIRMED", "CANCELLED"] }, "CONFIRMED"],
    ["confirmed order", { status: "CONFIRMED", allowedTransitions: ["PACKED", "CANCELLED"] }, "PACKED"],
    ["packed without a shipment", { status: "PACKED", allowedTransitions: ["CANCELLED"] }, "SHIPMENT"],
    ["packed with a shipment", { status: "PACKED", shipment, allowedTransitions: ["SHIPPING", "CANCELLED"] }, "SHIPPING"],
    // Có vận đơn mà backend không cho đi là vì khách đang xin huỷ, phải trả lời khách trước
    ["packed while the customer asks to cancel", { status: "PACKED", shipment, allowedTransitions: ["CANCELLED"] }, undefined],
    ["packed for pickup", { status: "PACKED", fulfillmentType: "PICKUP", allowedTransitions: ["DELIVERED", "CANCELLED"] }, "DELIVERED"],
    ["on the way", { status: "SHIPPING", shipment, allowedTransitions: ["DELIVERED", "RETURNED"] }, "DELIVERED"],
    ["waiting for payment", { status: "PENDING_PAYMENT", allowedTransitions: ["CANCELLED"] }, undefined],
    ["delivered", { status: "DELIVERED", allowedTransitions: ["COMPLETED"] }, undefined],
  ])("%s", (_why, patch, expected) => {
    expect(mainStep(order(patch))?.to).toBe(expected);
  });
});

describe("money to collect and to refund", () => {
  it("asks for the exact amount when the customer pays on delivery", () => {
    expect(handOverQuestion(order({})).title).toBe("Đã thu đủ 157.000đ?");
  });

  it("collects nothing for a prepaid order", () => {
    expect(amountToCollect(order({ paymentMethod: "BANK_TRANSFER", paidAmount: 157000 }))).toBe(0);
    expect(handOverQuestion(order({ paymentMethod: "BANK_TRANSFER", paidAmount: 157000 })).title).toBe("Khách đã nhận hàng?");
  });

  it.each<[string, Partial<AdminOrder>, string]>([
    ["cash on delivery", {}, "157.000đ"],
    ["prepaid", { status: "CONFIRMED", paymentMethod: "BANK_TRANSFER", paidAmount: 157000 }, "0đ, đã trả"],
    ["transfer has not arrived", { status: "PENDING_PAYMENT", paymentMethod: "BANK_TRANSFER" }, "Chưa trả tiền, chưa gói"],
    ["cancelled", { status: "CANCELLED" }, "Đơn đã huỷ, không gói"],
  ])("prints what the packer must know: %s", (_why, patch, expected) => {
    expect(slipMoney(order(patch))).toBe(expected);
  });

  it("refunds everything after a paid order is cancelled, minus what was already refunded", () => {
    expect(amountToRefund(order({ status: "CANCELLED", paidAmount: 157000 }))).toBe(157000);
    expect(amountToRefund(order({ status: "CANCELLED", paidAmount: 157000, refundedAmount: 57000 }))).toBe(100000);
  });

  it("refunds only the excess while the order is still going", () => {
    expect(amountToRefund(order({ status: "CONFIRMED", paidAmount: 157000 }))).toBe(0);
    expect(amountToRefund(order({ status: "CONFIRMED", paidAmount: 160000 }))).toBe(3000);
  });
});

describe("isInvoiceDue", () => {
  const invoice = { companyName: "Công ty TNHH A", taxCode: "0100000000", address: "1 Đường A", email: "a@example.com", invoiceNo: null, issuedAt: null };

  it("reminds only after the goods have left, and only until the number is recorded", () => {
    expect(isInvoiceDue({ status: "DELIVERED", invoice })).toBe(true);
    expect(isInvoiceDue({ status: "PACKED", invoice })).toBe(false);
    expect(isInvoiceDue({ status: "RETURNED", invoice })).toBe(false);
    expect(isInvoiceDue({ status: "DELIVERED", invoice: { ...invoice, invoiceNo: "1C26TBV-15" } })).toBe(false);
    expect(isInvoiceDue({ status: "DELIVERED", invoice: null })).toBe(false);
  });
});
