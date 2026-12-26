import { describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api-client";
import type { CreateOrderRequest, Quote } from "@/lib/api-types";

import { checkoutSchema, type CheckoutValues, createOrderKeys, paymentOptions, sendOrder, toOrderRequest, toQuoteRequest, withFormFields } from "./checkout";

const values: CheckoutValues = {
  fulfillmentType: "DELIVERY",
  customerName: " Nguyễn Văn A ",
  customerPhone: "0900000000",
  customerEmail: "a@example.com",
  shippingAddress: { provinceId: 1, wardId: 11, street: "1 Đường A" },
  warehouseId: 0,
  customerNote: "",
  wantsInvoice: false,
  invoice: { companyName: "", taxCode: "", address: "", email: "" },
  accepted: true,
};
const invoice = { companyName: " Công ty TNHH A ", taxCode: "0100000000-001", address: "1 Đường A, Hà Nội", email: "ketoan@example.com" };
const items = [{ variantId: 15, quantity: 100 }];
const quote: Quote = {
  lines: [],
  totals: { subtotal: 137000, couponDiscount: 10000, pointsDiscount: 0, shippingFee: 30000, shippingDiscount: 0, grandTotal: 157000, taxIncluded: 9407 },
  coupon: { code: "CHAO10K", applied: true, discount: 10000, reason: null },
  estimatedDeliveryFrom: null,
  estimatedDeliveryTo: null,
  paymentOptions: [
    { method: "MOMO", available: false, reason: "Quá mức tối đa" },
    { method: "CASH", available: false, reason: "Chỉ dùng khi nhận tại cửa hàng" },
    { method: "COD", available: true, reason: null },
  ],
  requiredPolicyIds: [1, 4],
  points: null,
};
const errorsOf = (input: CheckoutValues) => checkoutSchema.safeParse(input).error?.issues.map((issue) => issue.path.join(".")) ?? [];

describe("checkoutSchema", () => {
  it("asks for an address only when delivering", () => {
    const noPlace = { ...values, shippingAddress: { provinceId: 0, wardId: 0, street: "" } };
    expect(errorsOf(noPlace)).toEqual(["shippingAddress.provinceId", "shippingAddress.wardId", "shippingAddress.street"]);
    expect(errorsOf({ ...noPlace, fulfillmentType: "PICKUP" })).toEqual(["warehouseId"]);
  });

  it("checks the company only when an invoice is wanted", () => {
    expect(errorsOf(values)).toEqual([]);
    expect(errorsOf({ ...values, wantsInvoice: true })).toEqual(expect.arrayContaining(["invoice.companyName", "invoice.taxCode", "invoice.address", "invoice.email"]));
    expect(errorsOf({ ...values, wantsInvoice: true, invoice })).toEqual([]);
  });

  it("requires accepting the policies", () => {
    expect(errorsOf({ ...values, accepted: false })).toEqual(["accepted"]);
  });
});

describe("toQuoteRequest", () => {
  const none = { couponCode: "", pointsToUse: 0 };

  it("waits until there is something to buy and somewhere to send it", () => {
    expect(toQuoteRequest([], values, none)).toBeNull();
    expect(toQuoteRequest(items, { ...values, shippingAddress: { provinceId: 1, wardId: 0 } }, none)).toBeNull();
    expect(toQuoteRequest(items, { ...values, fulfillmentType: "PICKUP" }, none)).toBeNull();
  });

  it("sends only the fields of the chosen way to receive", () => {
    expect(toQuoteRequest(items, { ...values, warehouseId: 3 }, { couponCode: "CHAO10K", pointsToUse: 500 })).toEqual({ items, fulfillmentType: "DELIVERY", provinceId: 1, wardId: 11, couponCode: "CHAO10K", pointsToUse: 500 });
    expect(toQuoteRequest(items, { ...values, warehouseId: 3, fulfillmentType: "PICKUP" }, none)).toEqual({ items, fulfillmentType: "PICKUP", warehouseId: 3 });
  });

  it("sends the phone only with a coupon and only once it is a whole number", () => {
    const place = { ...values, warehouseId: 3 };
    const sent = (couponCode: string, customerPhone: string) => toQuoteRequest(items, place, { couponCode, customerPhone })?.customerPhone;
    expect(sent("CHAO10K", " 0912 000 333 ")).toBe("0912 000 333");
    expect(sent("CHAO10K", "0912")).toBeUndefined();
    expect(sent("", "0912000333")).toBeUndefined();
  });
});

describe("toOrderRequest", () => {
  const order = (input: CheckoutValues, from = quote) => toOrderRequest(checkoutSchema.parse(input), items, from, "COD");

  it("sends the total the customer is looking at and the policies they accepted", () => {
    expect(order(values)).toEqual({
      items,
      fulfillmentType: "DELIVERY",
      shippingAddress: { recipientName: "Nguyễn Văn A", phone: "0900000000", provinceId: 1, wardId: 11, street: "1 Đường A" },
      customerName: "Nguyễn Văn A",
      customerPhone: "0900000000",
      customerEmail: "a@example.com",
      paymentMethod: "COD",
      couponCode: "CHAO10K",
      expectedGrandTotal: 157000,
      acceptedPolicyIds: [1, 4],
    });
  });

  it("sends the points the store agreed to, not the number first asked for", () => {
    expect(order(values, { ...quote, points: { balance: 2000, usable: 500, used: 500, toEarn: 5 } })).toMatchObject({ pointsToUse: 500 });
    expect(order(values, { ...quote, points: { balance: 2000, usable: 500, used: 0, toEarn: 5 } })).not.toHaveProperty("pointsToUse");
  });

  it("sends the company only while the box is ticked, even if the fields are still filled", () => {
    expect(order({ ...values, wantsInvoice: true, invoice }).invoice).toEqual({ ...invoice, companyName: "Công ty TNHH A" });
    expect(order({ ...values, wantsInvoice: false, invoice })).not.toHaveProperty("invoice");
  });

  it("leaves out the address when picking up, and a coupon that was refused", () => {
    const refused = { ...quote, coupon: { code: "HET", applied: false, discount: 0, reason: "Hết lượt" } };
    const body = order({ ...values, fulfillmentType: "PICKUP", warehouseId: 3 }, refused);
    expect(body).toMatchObject({ fulfillmentType: "PICKUP", warehouseId: 3 });
    expect(body).not.toHaveProperty("shippingAddress");
    expect(body).not.toHaveProperty("couponCode");
  });
});

describe("paymentOptions", () => {
  const store = { paymentMethods: ["VNPAY", "COD", "CASH"] as Quote["paymentOptions"][number]["method"][] };

  it("keeps refused methods visible with the reason, hides the one for the other way to receive", () => {
    expect(paymentOptions(quote, store, "DELIVERY").map((o) => [o.method, o.reason])).toEqual([["COD", null], ["MOMO", "Quá mức tối đa"]]);
  });

  it("falls back to the store settings before the first quote", () => {
    expect(paymentOptions(undefined, store, "PICKUP").map((o) => o.method)).toEqual(["CASH", "VNPAY"]);
  });
});

describe("createOrderKeys", () => {
  const body = toOrderRequest(checkoutSchema.parse(values), items, quote, "COD");
  const changed: CreateOrderRequest = { ...body, paymentMethod: "VNPAY" };

  it("reuses the key when the same order is sent again, and makes a new one when anything changes", () => {
    let n = 0;
    const keys = createOrderKeys(() => `key-${++n}`);
    expect([keys.keyFor(body), keys.keyFor({ ...body }), keys.keyFor(changed), keys.keyFor(body)]).toEqual(["key-1", "key-1", "key-2", "key-3"]);
  });

  it("does not return the old order when the customer buys the same things again", () => {
    let n = 0;
    const keys = createOrderKeys(() => `key-${++n}`);
    keys.keyFor(body);
    keys.reset();
    expect(keys.keyFor(body)).toBe("key-2");
  });
});

describe("withFormFields", () => {
  const error = (field: string) => new ApiError(400, "VALIDATION_FAILED", "Dữ liệu chưa đúng", [{ field, message: "Sai rồi" }]);

  it("puts recipient errors on the single name and phone inputs", () => {
    expect(withFormFields(error("shippingAddress.phone"))).toMatchObject({ fields: [{ field: "customerPhone", message: "Sai rồi" }] });
  });

  it("keeps company errors on the company inputs", () => {
    expect(withFormFields(error("invoice.taxCode"))).toMatchObject({ fields: [{ field: "invoice.taxCode", message: "Sai rồi" }] });
  });

  it("turns errors without an input into the general message", () => {
    expect(withFormFields(error("items[0].quantity"))).toMatchObject({ fields: [], message: "Sai rồi" });
  });
});

describe("sendOrder", () => {
  const networkError = new ApiError(500, "NETWORK_ERROR", "Không kết nối được");

  it("resends after a dropped connection and returns the order", async () => {
    const send = vi.fn().mockRejectedValueOnce(networkError).mockResolvedValue("DH1");
    await expect(sendOrder(send, 0)).resolves.toBe("DH1");
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("gives up after three tries and tells the customer it is safe to press again", async () => {
    const send = vi.fn().mockRejectedValue(networkError);
    await expect(sendOrder(send, 0)).rejects.toMatchObject({ code: "NETWORK_ERROR", message: expect.stringContaining("không bị tạo hai lần") });
    expect(send).toHaveBeenCalledTimes(3);
  });

  it("never resends when the backend has answered", async () => {
    const send = vi.fn().mockRejectedValue(new ApiError(409, "PRICE_CHANGED", "Giá vừa thay đổi"));
    await expect(sendOrder(send, 0)).rejects.toMatchObject({ code: "PRICE_CHANGED" });
    expect(send).toHaveBeenCalledTimes(1);
  });
});
