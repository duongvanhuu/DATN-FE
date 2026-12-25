import { expect, it } from "vitest";

import { imageProblem, splitBatches } from "./bulk-images";

const MB = 1024 * 1024;
const image = (name: string, size = 1000, type = "image/jpeg") => Object.defineProperty(new File([], name, { type }), "size", { value: size });

it("refuses what the backend would refuse, with the reason", () => {
  expect(imageProblem(image("a.jpg"), new Set())).toBeNull();
  expect(imageProblem(image("a.svg", 10, "image/svg+xml"), new Set())).toContain("JPG");
  expect(imageProblem(image("a.jpg", 6 * MB), new Set())).toContain("6MB");
  expect(imageProblem(image("a.jpg"), new Set(["a.jpg"]))).toContain("Trùng tên");
});

it("keeps every batch under both limits and in order", () => {
  const sizes = (images: { file: File }[][]) => images.map((batch) => batch.length);
  const small = Array.from({ length: 120 }, (_, i) => ({ file: image(`${i}.jpg`) }));
  expect(sizes(splitBatches(small))).toEqual([50, 50, 20]);
  expect(splitBatches(small).flat()).toEqual(small);
  expect(sizes(splitBatches(Array.from({ length: 23 }, (_, i) => ({ file: image(`${i}.jpg`, 5 * MB) }))))).toEqual([11, 11, 1]);
  expect(splitBatches([])).toEqual([]);
});
