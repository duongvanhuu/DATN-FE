import { describe, expect, it } from "vitest";

import type { Policy } from "@/lib/api-types";

import { fromVietnamTime, policyVersions } from "./policy-versions";

const policy = (version: number, effectiveFrom: string, type: Policy["type"] = "RETURN"): Policy => ({ id: version, type, version, title: "Đổi trả", contentHtml: "<p>a</p>", effectiveFrom });
const now = new Date("2026-12-25T00:00:00Z");
const states = (policies: Policy[]) => policyVersions(policies, "RETURN", now).map(({ version, state }) => [version, state]);

describe("policyVersions", () => {
  it("keeps the old version current until the scheduled one starts", () => {
    expect(states([policy(1, "2026-01-01T00:00:00Z"), policy(2, "2027-01-01T00:00:00Z")])).toEqual([[2, "SCHEDULED"], [1, "CURRENT"]]);
  });

  it("picks the latest start time, not the highest version", () => {
    // Bản 2 hẹn tới tháng 12, trong lúc chờ đăng bản 3 áp dụng ngay
    expect(states([policy(1, "2026-01-01T00:00:00Z"), policy(2, "2026-12-01T00:00:00Z"), policy(3, "2026-06-01T00:00:00Z")])).toEqual([[3, "OLD"], [2, "CURRENT"], [1, "OLD"]]);
  });

  it("prefers the higher version when both start at the same time", () => {
    expect(states([policy(1, "2026-01-01T00:00:00Z"), policy(2, "2026-01-01T00:00:00Z")])).toEqual([[2, "CURRENT"], [1, "OLD"]]);
  });

  it("ignores other policy types", () => {
    expect(states([policy(1, "2026-01-01T00:00:00Z", "TERMS")])).toEqual([]);
  });
});

it("reads the picker value as Vietnam time", () => {
  expect(fromVietnamTime("2026-12-31T08:00")).toBe("2026-12-31T01:00:00.000Z");
});
