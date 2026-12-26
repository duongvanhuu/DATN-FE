import { describe, expect, it } from "vitest";

import type { Order } from "@/lib/api-types";

import { isCancelRequested, orderMessage } from "./order-message";

const order = (patch: Partial<Order>): Order => ({
  code: "DH261225000001",
  status: "PENDING",
  paymentStatus: "UNPAID",
  paymentMethod: "COD",
  placedAt: "2026-12-25T03:00:00Z",
  paymentDueAt: null,
  fulfillmentType: "DELIVERY",
  pickupLocation: null,
  returnLocation: null,
  customerName: "Trần Thị B",
  customerPhone: "0912345678",
  customerEmail: null,
  shipAddressText: "1 Lê Lợi",
  items: [],
  totals: { subtotal: 137000, couponDiscount: 0, pointsDiscount: 0, shippingFee: 20000, shippingDiscount: 0, grandTotal: 157000, taxIncluded: 0 },
  paidAmount: 0,
  refundedAmount: 0,
  returnedAmount: 0,
  payments: [],
  shipment: null,
  timeline: [],
  estimatedDeliveryFrom: "2026-12-26",
  estimatedDeliveryTo: "2026-12-28",
  customerNote: null,
  allowedActions: [],
  invoice: null,
  pointsUsed: 0,
  ...patch,
});

describe("orderMessage", () => {
  it.each<[string, Partial<Order>, string]>([
    ["on the way, pay on delivery", { status: "SHIPPING" }, "Hàng đang trên đường tới bạn. Dự kiến giao trước hết ngày 28/12/2026. Bạn trả 157.000đ khi nhận hàng."],
    ["prepaid", { status: "CONFIRMED", paymentMethod: "BANK_TRANSFER", paidAmount: 157000, estimatedDeliveryTo: null }, "Cửa hàng đang chuẩn bị hàng."],
    ["ready for pickup", { status: "PACKED", fulfillmentType: "PICKUP", paymentMethod: "CASH" }, "Hàng đã sẵn sàng, bạn tới cửa hàng và đọc mã đơn để nhận. Bạn trả 157.000đ khi nhận hàng."],
    ["delivered", { status: "DELIVERED", paidAmount: 157000 }, "Bạn đã nhận hàng."],
    ["cancelled after paying", { status: "CANCELLED", paymentMethod: "VNPAY", paidAmount: 157000 }, "Đơn đã huỷ, cửa hàng không giữ hàng nữa. Cửa hàng sẽ hoàn lại 157.000đ cho bạn."],
    ["delivery failed, nothing was paid", { status: "RETURNED", returnedAmount: 157000 }, "Hàng không giao được và đã về lại cửa hàng."],
    [
      "one item came back, the refund is on its way",
      { status: "DELIVERED", paidAmount: 157000, returnedAmount: 50000, refundedAmount: 20000 },
      "Bạn đã nhận hàng. Cửa hàng sẽ hoàn lại 30.000đ cho bạn.",
    ],
    [
      "everything came back but the customer pays for delivery",
      { status: "RETURNED", paidAmount: 157000, returnedAmount: 137000, timeline: [{ status: "DELIVERED", label: "Đã giao", note: null, at: "2026-12-26T03:00:00Z" }] },
      "Bạn đã trả lại hàng. Cửa hàng sẽ hoàn lại 137.000đ cho bạn.",
    ],
    ["cancelled, nothing was paid", { status: "CANCELLED" }, "Đơn đã huỷ, cửa hàng không giữ hàng nữa."],
  ])("%s", (_why, patch, expected) => {
    expect(orderMessage(order(patch))).toBe(expected);
  });

  it("says how much and until when for an unpaid order", () => {
    expect(orderMessage(order({ status: "PENDING_PAYMENT", paymentMethod: "BANK_TRANSFER", paymentDueAt: "2026-12-26T03:00:00Z" }))).toMatch(/^Đơn chờ bạn trả 157\.000đ trước .*26\/12\/26, quá hạn thì đơn tự huỷ\.$/);
  });
});

it("asks only for the missing part after a short transfer", () => {
  const short = order({ status: "PENDING_PAYMENT", paymentMethod: "BANK_TRANSFER", paidAmount: 100000, paymentDueAt: "2026-12-26T03:00:00Z" });
  expect(orderMessage(short)).toBe("Cửa hàng đã nhận 100.000đ, đơn chờ bạn trả nốt 57.000đ.");
});

it("does not ask for money while the shop is checking a payment", () => {
  const review = { provider: "VNPAY", status: "REVIEW", amount: 157000, message: null, paidAt: null } as const;
  expect(orderMessage(order({ status: "PENDING_PAYMENT", paymentMethod: "VNPAY", payments: [review] }))).toBe("Cửa hàng đang kiểm tra khoản tiền bạn đã trả, bạn không cần trả thêm.");
});

it("knows the shop has not answered the cancel request yet", () => {
  expect(isCancelRequested(order({ status: "CONFIRMED" }))).toBe(true);
  expect(isCancelRequested(order({ status: "CONFIRMED", allowedActions: ["REQUEST_CANCEL"] }))).toBe(false);
  expect(isCancelRequested(order({ status: "PACKED" }))).toBe(false);
});
