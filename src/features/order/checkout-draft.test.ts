import { beforeEach, expect, it, vi } from "vitest";

import type { CheckoutValues } from "./checkout";
import { clearDraft, loadCoupon, loadDraft, readCoupon, readDraft, saveCoupon, saveDraft } from "./checkout-draft";

const values: CheckoutValues = {
  fulfillmentType: "DELIVERY",
  customerName: "Nguyễn Văn A",
  customerPhone: "0900000000",
  customerEmail: "a@example.com",
  shippingAddress: { provinceId: 1, wardId: 11, street: "1 Đường A" },
  warehouseId: 0,
  customerNote: "",
  wantsInvoice: false,
  invoice: { companyName: "", taxCode: "", address: "", email: "" },
  accepted: true,
};

beforeEach(() => {
  const store = new Map<string, string>();
  vi.stubGlobal("sessionStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  });
});

it("keeps everything the customer typed except the consent tick", () => {
  saveDraft("khach", values);
  const { accepted, ...typed } = values;
  expect(loadDraft("khach")).toEqual(typed);
});

it("does not show one person's address to the next one who signs in", () => {
  saveDraft("khach", values);
  expect(loadDraft("7")).toBeNull();
});

it("forgets the form once the order is placed", () => {
  saveDraft("khach", values);
  clearDraft();
  expect(loadDraft("khach")).toBeNull();
});

it("ignores drafts it cannot read", () => {
  expect(readDraft("{", "khach")).toBeNull();
  expect(readDraft(JSON.stringify({ owner: "khach", values: { customerName: "A" } }), "khach")).toBeNull();
});

it("keeps the applied coupon across a reload, for the same person only", () => {
  saveCoupon("7", "GIAM10");
  expect(loadCoupon("7")).toBe("GIAM10");
  expect(loadCoupon("khach")).toBe("");
});

it("forgets the coupon when it is removed or the order is placed", () => {
  saveCoupon("7", "GIAM10");
  saveCoupon("7", "");
  expect(loadCoupon("7")).toBe("");
  saveCoupon("7", "GIAM10");
  clearDraft();
  expect(loadCoupon("7")).toBe("");
  expect(readCoupon("{", "7")).toBe("");
});
