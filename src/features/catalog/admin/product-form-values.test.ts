import { describe, expect, it } from "vitest";

import type { AdminVariantInput, SpecDef, SpecInput } from "@/lib/api-types";

import { filledSpecs, specText, suggestSku, variantsFor, withSkus } from "./product-form-values";

const variant = (id: number, ...optionValues: string[]): AdminVariantInput => ({ id, sku: `SKU-${id}`, optionValues, price: id * 100 });
const summary = (variants: AdminVariantInput[]) => variants.map((v) => [v.id ?? "mới", ...(v.optionValues ?? [])].join(" "));

describe("sinh các loại hàng từ tuỳ chọn", () => {
  it("không có tuỳ chọn thì giữ đúng một loại", () => {
    expect(summary(variantsFor([], [variant(1)]))).toEqual(["1"]);
  });

  it("thêm một giá trị thì chỉ thêm dòng mới, dòng cũ giữ nguyên mã", () => {
    const options = [{ name: "Trị số", values: ["1k", "2k", "10k"] }];
    const result = variantsFor(options, [variant(1, "1k"), variant(2, "10k")]);
    expect(summary(result)).toEqual(["1 1k", "mới 2k", "2 10k"]);
    expect(result[1]).toMatchObject({ sku: "", price: 100 });
  });

  it("thêm tuỳ chọn thứ hai thì dòng cũ thành tổ hợp đầu tiên của nó", () => {
    const options = [
      { name: "Trị số", values: ["1k", "2k"] },
      { name: "Đóng gói", values: ["Lẻ", "Gói"] },
    ];
    expect(summary(variantsFor(options, [variant(1, "1k"), variant(2, "2k")]))).toEqual(["1 1k Lẻ", "mới 1k Gói", "2 2k Lẻ", "mới 2k Gói"]);
  });

  it("bớt một giá trị thì dòng của nó mất, không bị gán cho giá trị khác", () => {
    const options = [{ name: "Trị số", values: ["2k"] }];
    expect(summary(variantsFor(options, [variant(1, "1k"), variant(2, "2k")]))).toEqual(["2 2k"]);
  });

  it("tuỳ chọn mới đặt tên, chưa có giá trị nào thì chưa đổi gì", () => {
    expect(summary(variantsFor([{ name: "Màu", values: [] }], [variant(1)]))).toEqual(["1"]);
  });
});

it.each([
  ["DT-14W", ["10 kΩ"], "DT-14W-10K"],
  ["TU", ["100 µF", "16 V"], "TU-100UF-16V"],
  ["LED", ["Đỏ"], "LED-DO"],
  ["R", ["4,7 kΩ"], "R-4.7K"],
])("%s với %j ra %s", (code, values, sku) => {
  expect(suggestSku(code, values)).toBe(sku);
});

it("SKU để trống thì lấy theo mã sản phẩm, đã gõ thì giữ", () => {
  const variants = [variant(1, "1k"), { ...variant(2, "2k"), sku: " " }];
  expect(withSkus("R", variants).map((v) => v.sku)).toEqual(["SKU-1", "R-2K"]);
});

describe("thông số", () => {
  const def = (dataType: SpecDef["dataType"], unit: string | null = "V"): SpecDef => ({ id: 1, code: "x", name: "X", dataType, unit, isFilterable: true, isRequired: false });
  const spec = (values: Partial<SpecInput>): SpecInput => ({ specId: 1, displayText: "", numMin: null, numMax: null, ...values });

  it("ghép số với đơn vị", () => {
    expect(specText(def("NUMBER"), spec({ numMin: 3.3 }))).toBe("3,3 V");
    expect(specText(def("RANGE"), spec({ numMin: 5, numMax: 20 }))).toBe("5 V đến 20 V");
    expect(specText(def("RANGE"), spec({ numMin: 5, numMax: 5 }))).toBe("5 V");
    expect(specText(def("TEXT"), spec({ displayText: " SOP-8 " }))).toBe("SOP-8");
  });

  it("bỏ ô trống và nhớ vị trí cũ trên form", () => {
    expect(filledSpecs([spec({}), spec({ displayText: "SOP-8" })], [def("TEXT")])).toEqual({ specs: [spec({ displayText: "SOP-8" })], positions: [1] });
  });
});
