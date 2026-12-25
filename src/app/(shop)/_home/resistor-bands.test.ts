import { expect, it } from "vitest";

import { formatOhms, readBands } from "./resistor-bands";

it.each([
  ["nâu đen cam", 1, 0, 3, "10 kΩ"],
  ["vàng tím đỏ", 4, 7, 2, "4,7 kΩ"],
  ["đỏ đỏ nâu", 2, 2, 1, "220 Ω"],
  ["nâu đen đen", 1, 0, 0, "10 Ω"],
  ["nâu đen lục", 1, 0, 5, "1 MΩ"],
])("%s", (_, first, second, multiplier, expected) => {
  expect(formatOhms(readBands(first, second, multiplier))).toBe(expected);
});
