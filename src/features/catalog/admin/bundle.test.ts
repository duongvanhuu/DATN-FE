import { expect, it } from "vitest";

import type { BundlePart } from "@/lib/api-types";

import { bundleProblem, isSameBundle } from "./bundle";

const part = (componentVariantId: number, quantity: number, bundleVariantId = 1): BundlePart => ({
  bundleVariantId,
  componentVariantId,
  quantity,
  sku: `SKU-${componentVariantId}`,
  name: "Điện trở",
  variantName: null,
  slug: null,
});

it("ignores the order when comparing two bundles", () => {
  expect(isSameBundle([part(2, 10), part(3, 1)], [part(3, 1), part(2, 10)])).toBe(true);
});

it.each([
  ["a quantity changed", [part(2, 5)]],
  ["a part was removed", []],
  ["the same part moved to another kit variant", [part(2, 10, 9)]],
])("sees a difference when %s", (_what, next) => {
  expect(isSameBundle([part(2, 10)], next)).toBe(false);
});

it("names the part that the backend refused", () => {
  const parts = [part(2, 10), part(3, 1)];
  expect(bundleProblem([{ field: "items[1].componentVariantId", message: "Món này bị lặp" }], parts)).toBe("SKU-3: Món này bị lặp");
  expect(bundleProblem([{ field: "items", message: "Quá nhiều món" }], parts)).toBe("Quá nhiều món");
  expect(bundleProblem([], parts)).toBeNull();
});
