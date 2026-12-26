import { describe, expect, it } from "vitest";

import type { DashboardTodo } from "@/lib/api-types";

import { menuCounts } from "./menu-counts";

const todo: DashboardTodo = {
  toConfirm: 1,
  toPack: 2,
  cancelRequests: 3,
  deliveryProblems: 4,
  toRefund: 5,
  paymentReview: 6,
  returns: 7,
  lowStock: 8,
  openTickets: 9,
  unmatchedBankTransactions: 0,
};

describe("menuCounts", () => {
  it("counts the orders waiting for a refund next to the refund page", () => {
    expect(menuCounts(todo)["/admin/hoan-tien"]).toBe(5);
  });
  it("leaves overlapping order problems out of the order count", () => {
    expect(menuCounts(todo)["/admin/don-hang"]).toBe(6);
  });
});
