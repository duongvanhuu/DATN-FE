import { expect, it } from "vitest";

import { toPath, withQuery } from "./redirects";

it("keeps what follows the question mark, so a shared ?sku= link still opens the right variant", () => {
  expect(withQuery("/san-pham/b", { sku: "R-1K", tag: ["a", "b"], empty: undefined })).toBe("/san-pham/b?sku=R-1K&tag=a&tag=b");
  expect(withQuery("/san-pham/b", {})).toBe("/san-pham/b");
});

it("encodes a path with accents for the Location header, and leaves an encoded one alone", () => {
  expect(withQuery("/bài-viết", {})).toBe("/b%C3%A0i-vi%E1%BA%BFt");
  expect(withQuery("/b%C3%A0i", {})).toBe("/b%C3%A0i");
});

it.each([
  ["/san-pham/a", "/san-pham/a"],
  [" /san-pham/a?sku=1#mo-ta ", "/san-pham/a"],
  ["https://web-cu.vn/b%C3%A0i-vi%E1%BA%BFt/1.html?utm=x", "/bài-viết/1.html"],
  ["/100%", "/100%"],
  ["san-pham/a", "san-pham/a"],
])("reads the old path from %s", (text, path) => {
  expect(toPath(text)).toBe(path);
});

it("does not quietly turn a link to another site into a page of this one", () => {
  expect(toPath("https://shop.vn/san-pham/b", "https://shop.vn")).toBe("/san-pham/b");
  expect(toPath("https://web-khac.vn/san-pham/b", "https://shop.vn")).toBe("https://web-khac.vn/san-pham/b");
  expect(toPath("//web-khac.vn/a", "https://shop.vn")).toBe("//web-khac.vn/a");
});
