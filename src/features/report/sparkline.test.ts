import { expect, it } from "vitest";

import { sparklinePoints } from "./sparkline";

it("puts zero on the bottom edge and the largest value on the top", () => {
  expect(sparklinePoints([0, 5, 10], 24, 14)).toBe("2,12 12,7 22,2");
});

it("stays on the bottom when nothing sold", () => {
  expect(sparklinePoints([0, 0], 24, 14)).toBe("2,12 22,12");
});
