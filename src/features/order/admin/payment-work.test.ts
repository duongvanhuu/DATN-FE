import { describe, expect, it } from "vitest";

import type { AdminPayment } from "@/lib/api-types";

import { amountNote, canConfirm, canReconcile } from "./payment-work";

const STATUSES: AdminPayment["status"][] = ["PENDING", "SUCCEEDED", "FAILED", "EXPIRED", "REVIEW"];
const allowed = (rule: typeof canConfirm, provider: AdminPayment["provider"]) => STATUSES.filter((status) => rule({ provider, status }));

describe("canConfirm", () => {
  it("accepts a bank transfer that arrives late", () => {
    expect(allowed(canConfirm, "BANK_TRANSFER")).toEqual(["PENDING", "FAILED", "EXPIRED", "REVIEW"]);
  });
  it("leaves gateways to the gateway unless the amount is wrong", () => {
    expect(allowed(canConfirm, "VNPAY")).toEqual(["REVIEW"]);
  });
  it("lets a customer who chose to pay on delivery pay earlier", () => {
    expect(allowed(canConfirm, "COD")).toEqual(["PENDING"]);
  });
});

describe("canReconcile", () => {
  it("only asks gateways, and only until the money is in", () => {
    expect(allowed(canReconcile, canReject, "MOMO")).toEqual(["PENDING", "FAILED", "EXPIRED", "REVIEW"]);
    expect(allowed(canReconcile, "BANK_TRANSFER")).toEqual([]);
  });
});

describe("amountNote", () => {
  const transfer = { provider: "BANK_TRANSFER", status: "PENDING", amount: 225000 } as const;
  it("says nothing when the amount is right or not typed yet", () => {
    expect(amountNote(transfer, 225000)).toBeNull();
    expect(amountNote(transfer, null)).toBeNull();
  });
  it("tells what happens to the order when the amount differs", () => {
    expect(amountNote(transfer, 200000)).toBe("Thiếu 25.000đ, đơn vẫn chờ khách trả nốt");
    expect(amountNote(transfer, 230000)).toBe("Thừa 5.000đ, đơn sẽ có cờ cần hoàn tiền");
    expect(amountNote({ ...transfer, provider: "COD" }, 200000)).toMatch(/phải nhận đủ/);
    expect(amountNote({ ...transfer, status: "EXPIRED" }, 200000)).toBe("Thiếu 25.000đ");
  });
});

describe("canReject", () => {
  it("closes only payments the gateway reported with a wrong amount", () => {
    expect(canReject({ provider: "VNPAY", status: "REVIEW" })).toBe(true);
    for (const status of ["PENDING", "SUCCEEDED", "FAILED", "EXPIRED"] as const) expect(canReject({ provider: "VNPAY", status })).toBe(false);
  });
});
