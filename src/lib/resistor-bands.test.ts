import { expect, it } from "vitest";

import { bandColors, BANDS, formatOhms, readBands } from "./resistor-bands";

it.each([
  ["nâu đen cam", 1, 0, 3, "10 kΩ"],
  ["vàng tím đỏ", 4, 7, 2, "4,7 kΩ"],
  ["đỏ đỏ nâu", 2, 2, 1, "220 Ω"],
  ["nâu đen đen", 1, 0, 0, "10 Ω"],
  ["nâu đen lục", 1, 0, 5, "1 MΩ"],
])("%s", (_, first, second, multiplier, expected) => {
  expect(formatOhms(readBands(first, second, multiplier))).toBe(expected);
});

const FILM = "Điện trở màng kim loại 1/4 W sai số 1%, chân cắm";
const colorsOf = (...names: string[]) => names.map((name) => BANDS.find((band) => band.name === name)?.color);

it.each([
  ["10 Ω", "Nâu", "Đen", "Đen"],
  ["220 Ω", "Đỏ", "Đỏ", "Nâu"],
  ["2,2 kΩ", "Đỏ", "Đỏ", "Đỏ"],
  ["4,7 kΩ / Lẻ từng con", "Vàng", "Tím", "Đỏ"],
  ["1 MΩ", "Nâu", "Đen", "Lục"],
])("draws the bands of %s", (value, ...names) => {
  expect(bandColors(FILM, value)?.slice(0, 3)).toEqual(colorsOf(...names));
});

it("draws the tolerance band from the product name", () => {
  expect(bandColors(FILM, "1 kΩ")?.[3]).toBe(BANDS[1]?.color);
  expect(bandColors("Điện trở than 1/4 W sai số 5%", "1 kΩ")?.[3]).not.toBe(BANDS[1]?.color);
});

it.each([
  ["Biến trở tam giác 3386", "10 kΩ"],
  ["Điện trở dán 0805", "10 kΩ"],
  [FILM, "4,99 kΩ"],
  [FILM, "1 Ω"],
  [FILM, "Gói 100 con"],
])("draws nothing for %s %s", (name, value) => {
  expect(bandColors(name, value)).toBeNull();
});
