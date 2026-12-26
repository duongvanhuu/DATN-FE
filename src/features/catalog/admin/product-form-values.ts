import type { AdminProduct, AdminProductInput, AdminVariantInput, Option, SpecDef, SpecInput } from "@/lib/api-types";

/** Giá trị của form là đúng thứ sẽ gửi đi, chỉ khác là mọi danh sách luôn có, để khỏi phải kiểm tra undefined. */
export type ProductFormValues = AdminProductInput & Required<Pick<AdminProductInput, "options" | "variants" | "specs" | "images" | "documents">>;

/** SKU để trống thì lúc lưu lấy theo mã sản phẩm, xem `withSkus`. */
const newVariant = (optionValues: string[] = []): AdminVariantInput => ({
  sku: "",
  optionValues,
  price: 0,
  minOrderQty: 1,
  orderMultiple: 1,
  weightGram: 0,
  isActive: true,
  priceTiers: [],
});

export const emptyProduct = (): ProductFormValues => ({
  code: "",
  name: "",
  unit: "Cái",
  status: "DRAFT",
  warrantyMonths: 0,
  isFeatured: false,
  options: [],
  variants: [newVariant()],
  specs: [],
  images: [],
  documents: [],
});

/** Bỏ các trường chỉ để xem như tồn kho, giá vốn, ngày tạo, và các phần có API riêng như nhãn, bộ kit. */
export function toFormValues(product: AdminProduct): ProductFormValues {
  const { id, createdAt, updatedAt, variants, tags, relations, productType, bundleItems, ...rest } = product;
  return {
    ...rest,
    variants: editableVariants(product).map((v) => ({
      id: v.id,
      sku: v.sku,
      mpn: v.mpn,
      barcode: v.barcode,
      optionValues: v.optionValues,
      price: v.price,
      compareAtPrice: v.compareAtPrice,
      minOrderQty: v.minOrderQty,
      orderMultiple: v.orderMultiple,
      packaging: v.packaging,
      packageQuantity: v.packageQuantity,
      weightGram: v.weightGram,
      lengthCm: v.lengthCm,
      widthCm: v.widthCm,
      heightCm: v.heightCm,
      isActive: v.isActive,
      priceTiers: v.priceTiers,
    })),
  };
}

/** Loại đã bán rồi mà bị bớt khỏi sản phẩm thì backend giữ lại ở dạng ẩn, không còn giá trị tuỳ chọn nào. Form không hiện các dòng đó. */
function editableVariants({ options, variants }: AdminProduct) {
  if (options.length > 0) return variants.filter((v) => v.optionValues.length === options.length);
  return [variants.find((v) => v.isActive) ?? variants[0]];
}

/** Sản phẩm mới chép từ sản phẩm cũ. Mã, SKU, mã vạch không được trùng nên để trống. */
export function copyProduct(product: AdminProduct): ProductFormValues {
  const { version, slug, ...values } = toFormValues(product);
  return {
    ...values,
    code: "",
    status: "DRAFT",
    images: values.images.map((image) => ({ ...image, variantSku: null })),
    variants: values.variants.map(({ id, barcode, ...v }) => ({ ...v, sku: "" })),
  };
}

/**
 * Sinh đủ mọi tổ hợp của các tuỳ chọn. Dòng nào đã có thì giữ nguyên giá, SKU và mã của nó.
 * Thêm hoặc bớt tuỳ chọn cuối thì dòng cũ khớp theo phần đầu: "1kΩ" thành "1kΩ, Gói 100".
 */
export function variantsFor(options: Option[], current: AdminVariantInput[]): AdminVariantInput[] {
  const filled = options.filter((option) => option.values.length > 0);
  const combinations = filled.reduce<string[][]>((all, option) => all.flatMap((values) => option.values.map((value) => [...values, value])), [[]]);
  const unused = [...current];
  const take = (values: string[]) => {
    const at = unused.findIndex(({ optionValues = [] }) => {
      const shared = Math.min(values.length, optionValues.length);
      return values.slice(0, shared).every((value, i) => value === optionValues[i]);
    });
    return at < 0 ? undefined : unused.splice(at, 1)[0];
  };
  // Khớp đủ giá trị được chọn trước, nếu không thì dòng mới có thể lấy mất dòng cũ của tổ hợp khác
  const exact = new Map(combinations.map((values) => [values, takeExact(unused, values)]));
  return combinations.map((values) => {
    const old = exact.get(values) ?? take(values);
    if (old) return { ...old, optionValues: values };
    const like = current.at(0);
    return {
      ...newVariant(values),
      ...(like && { price: like.price, minOrderQty: like.minOrderQty, orderMultiple: like.orderMultiple, weightGram: like.weightGram }),
    };
  });
}

function takeExact(unused: AdminVariantInput[], values: string[]) {
  const at = unused.findIndex(({ optionValues = [] }) => optionValues.length === values.length && optionValues.every((value, i) => value === values[i]));
  return at < 0 ? undefined : unused.splice(at, 1)[0];
}

/** "DT-14W" và "4,7 kΩ" ra "DT-14W-4.7K". SKU chỉ nhận chữ không dấu, số và . _ / - */
export function suggestSku(code: string, values: string[]): string {
  const parts = values.map((value) =>
    value
      .replace(/Ω/g, "")
      .replace(/,/g, ".") // bỏ hẳn dấu phẩy thì 4,7 kΩ trùng với 47 kΩ
      .replace(/µ/g, "u")
      .replace(/[đĐ]/g, "D")
      .normalize("NFD")
      .replace(/[^\w./-]/g, "")
      .toUpperCase(),
  );
  return [code, ...parts].filter(Boolean).join("-").slice(0, 50);
}

export const withSkus = (code: string, variants: AdminVariantInput[]) => variants.map((v) => ({ ...v, sku: v.sku.trim() || suggestSku(code, v.optionValues ?? []) }));

/* Thông số */

/** Giữ thông số đã nhập, thêm ô trống cho những thông số danh mục này cần. */
export function withCategorySpecs(specs: SpecInput[], needed: SpecDef[]): SpecInput[] {
  const filled = specs.filter((spec) => spec.displayText || spec.numMin != null);
  const missing = needed.filter((def) => !filled.some((spec) => spec.specId === def.id));
  return [...filled, ...missing.map((def) => ({ specId: def.id, displayText: "", numMin: null, numMax: null }))];
}

const isNumeric = (spec: SpecDef) => spec.dataType === "NUMBER" || spec.dataType === "RANGE";

/** Thông số kiểu số thì chữ hiển thị ghép từ số và đơn vị, để mọi sản phẩm viết giống nhau: "5 V đến 20 V". */
export function specText(def: SpecDef, { displayText, numMin, numMax }: SpecInput): string {
  if (!isNumeric(def)) return displayText.trim();
  if (numMin == null) return "";
  const text = (value: number) => [String(value).replace(".", ","), def.unit].filter(Boolean).join(" ");
  return def.dataType === "RANGE" && numMax != null && numMax !== numMin ? `${text(numMin)} đến ${text(numMax)}` : text(numMin);
}

/** Dùng với `register(name, asNumber)`: ô để trống là null, không phải NaN. */
export const asNumber = { setValueAs: (value: unknown) => (value === "" || value == null ? null : Number(value)) };
/** Cho ô bắt buộc có số như giá: để trống là 0, backend sẽ báo thiếu khi đăng bán. */
export const asAmount = { setValueAs: (value: unknown) => Number(value) || 0 };

/** Bỏ ô thông số để trống. `positions[i]` là chỗ trên form của thông số thứ i gửi đi, để lỗi của backend hiện đúng ô. */
export function filledSpecs(specs: SpecInput[], definitions: SpecDef[]) {
  const rows = specs.flatMap((spec, position) => {
    const def = definitions.find((d) => d.id === spec.specId);
    const displayText = def ? specText(def, spec) : spec.displayText;
    return displayText ? [{ position, spec: { ...spec, displayText } }] : [];
  });
  return { specs: rows.map((row) => row.spec), positions: rows.map((row) => row.position) };
}
