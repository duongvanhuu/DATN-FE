import type { Policy } from "@/lib/api-types";

export type PolicyState = "CURRENT" | "SCHEDULED" | "OLD";

export const POLICY_STATE: Record<PolicyState, string> = { CURRENT: "Đang áp dụng", SCHEDULED: "Hẹn giờ", OLD: "Bản cũ" };

/** Các phiên bản của một loại kèm tình trạng, theo đúng cách backend chọn bản cho khách xem: bản có hiệu lực gần đây nhất. */
export function policyVersions(policies: Policy[], type: Policy["type"], now: Date): (Policy & { state: PolicyState })[] {
  const versions = policies.filter((policy) => policy.type === type).sort((a, b) => b.version - a.version);
  const isStarted = (policy: Policy) => new Date(policy.effectiveFrom) <= now;
  // Đã xếp theo phiên bản giảm dần, nên hai bản cùng giờ thì bản mới hơn được chọn
  const current = versions.filter(isStarted).reduce<Policy | undefined>((best, policy) => (!best || new Date(policy.effectiveFrom) > new Date(best.effectiveFrom) ? policy : best), undefined);
  return versions.map((policy) => ({ ...policy, state: policy === current ? "CURRENT" : isStarted(policy) ? "OLD" : "SCHEDULED" }));
}

/** Ô chọn ngày giờ của trình duyệt trả "2026-12-31T08:00", luôn hiểu là giờ Việt Nam như mọi giờ khác trên web. */
export const fromVietnamTime = (value: string) => new Date(`${value}:00+07:00`).toISOString();
