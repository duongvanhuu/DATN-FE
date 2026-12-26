import { describe, expect, it } from "vitest";

import type { RelatedProduct } from "@/lib/api-types";

import { moveUp, withRelated } from "./relations";

const related = (relatedProductId: number, type: RelatedProduct["type"], sortOrder: number): RelatedProduct => ({ relatedProductId, type, sortOrder, code: `SP${relatedProductId}`, name: `Sản phẩm ${relatedProductId}` });

describe("withRelated", () => {
  const relations = [related(5, "ALTERNATIVE", 0), related(6, "ALTERNATIVE", 1), related(9, "ACCESSORY", 0)];

  it("keeps the other type and renumbers the edited one", () => {
    expect(withRelated(relations, "ALTERNATIVE", [6, 7])).toEqual([
      { relatedProductId: 9, type: "ACCESSORY", sortOrder: 0 },
      { relatedProductId: 6, type: "ALTERNATIVE", sortOrder: 0 },
      { relatedProductId: 7, type: "ALTERNATIVE", sortOrder: 1 },
    ]);
  });

  it("builds on a list that is still being saved, so a quick second pick keeps the first", () => {
    const saving = withRelated([], "ALTERNATIVE", [6]);
    expect(withRelated(saving, "ACCESSORY", [9]).map((relation) => relation.relatedProductId)).toEqual([6, 9]);
  });

  it("can clear one type without touching the other", () => {
    expect(withRelated(relations, "ACCESSORY", []).map((relation) => relation.relatedProductId)).toEqual([5, 6]);
  });
});

describe("moveUp", () => {
  it("swaps with the previous item, the first one stays", () => {
    expect(moveUp([1, 2, 3], 2)).toEqual([1, 3, 2]);
    expect(moveUp([1, 2, 3], 0)).toEqual([1, 2, 3]);
  });
});
