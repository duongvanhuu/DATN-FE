import { describe, expect, it } from "vitest";

import type { AdminPayment } from "@/lib/api-types";

import { canConfirm, canReconcile } from "./payment-work";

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
    expect(allowed(canReconcile, "MOMO")).toEqual(["PENDING", "FAILED", "EXPIRED", "REVIEW"]);
    expect(allowed(canReconcile, "BANK_TRANSFER")).toEqual([]);
  });
});
