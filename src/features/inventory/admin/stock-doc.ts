import type { ApiError } from "@/lib/api-client";
import type { StockDoc, StockDocInput, StockItem } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

export type DocType = StockDocInput["type"];

/** Tồn đầu kỳ tự có khi thêm sản phẩm, không lập bằng tay nên không nằm ở đây. */
export const DOC_TYPES = ["PURCHASE", "TRANSFER", "STOCKTAKE", "DISPOSAL"] as const satisfies DocType[];
export const DOC_STATUSES = ["DRAFT", "COMPLETED", "CANCELLED"] as const satisfies StockDoc["status"][];

export const DOC_TYPE: Record<StockDoc["type"], string> = {
  OPENING: "Tồn đầu kỳ",
  PURCHASE: "Nhập hàng",
  TRANSFER: "Chuyển kho",
  STOCKTAKE: "Kiểm kho",
  DISPOSAL: "Xuất huỷ",
};
export const DOC_STATUS: Record<StockDoc["status"], string> = { DRAFT: "Nháp", COMPLETED: "Đã hoàn tất", CANCELLED: "Đã huỷ" };

/** Một dòng trên phiếu đang sửa. Số lượng và giá giữ nguyên chữ người ta gõ, tới lúc lưu mới đổi thành số. */
export type Line = {
  variantId: number;
  sku: string;
  productName: string;
  variantName: string | null;
  /** Có thể bán ở kho đang chọn */
  available: number;
  binLocation: string | null;
  quantity: string;
  unitCost: string;
  /** Kiểm kho: tồn trên hệ thống lúc lưu số đếm, `null` là chưa lưu dòng này */
  systemQty: number | null;
};

export type Draft = {
  type: DocType;
  warehouseId: number;
  toWarehouseId: number | null;
  supplierId: number | null;
  supplierInvoice: string;
  expectedAt: string;
  note: string;
  lines: Line[];
};

/** Lỗi theo ô: `supplierId`, `lines`, hoặc `15.quantity` với 15 là mã biến thể. */
export type DocErrors = Record<string, string>;

export const MAX_LINES = 1000;

/** "1.000" và "1000" đều ra 1000. Số lẻ, chữ, ô trống ra `null`. */
export function parseCount(text: string): number | null {
  const compact = text.trim();
  return /^(\d+|[1-9]\d{0,2}([.,\s]\d{3})+)$/.test(compact) ? Number(compact.replace(/\D/g, "")) : null;
}

export const toLine = (item: StockItem, quantity = "", unitCost = ""): Line => ({
  variantId: item.variantId,
  sku: item.sku,
  productName: item.productName,
  variantName: item.variantName,
  available: item.available,
  binLocation: item.binLocation,
  quantity,
  unitCost,
  systemQty: null,
});

/** @param items tồn và kệ ở kho của phiếu, vì phiếu không lưu hai thứ đó */
export function toDraft(doc: StockDoc, type: DocType, items: StockItem[]): Draft {
  const stock = new Map(items.map((item) => [item.variantId, item]));
  return {
    type,
    warehouseId: doc.warehouseId,
    toWarehouseId: doc.toWarehouseId,
    supplierId: doc.supplierId,
    supplierInvoice: doc.supplierInvoice ?? "",
    expectedAt: doc.expectedAt ?? "",
    note: doc.note ?? "",
    lines: doc.items.map((line) => ({
      variantId: line.variantId,
      sku: line.sku,
      productName: line.productName,
      variantName: line.variantName,
      available: stock.get(line.variantId)?.available ?? 0,
      binLocation: stock.get(line.variantId)?.binLocation ?? null,
      quantity: formatNumber(line.quantity),
      unitCost: line.unitCost === null ? "" : formatNumber(line.unitCost),
      systemQty: line.systemQty,
    })),
  };
}

/** Phiếu kiểm chỉ gửi dòng đã đếm: backend không có trạng thái "chưa đếm", gửi 0 thì thành mất hết hàng. */
export const linesToSend = ({ type, lines }: Draft) => (type === "STOCKTAKE" ? lines.filter((line) => parseCount(line.quantity) !== null) : lines);

export function toInput(draft: Draft): StockDocInput {
  const isPurchase = draft.type === "PURCHASE";
  return {
    type: draft.type,
    warehouseId: draft.warehouseId,
    toWarehouseId: draft.type === "TRANSFER" ? draft.toWarehouseId : null,
    supplierId: isPurchase ? draft.supplierId : null,
    supplierInvoice: isPurchase ? draft.supplierInvoice.trim() || null : null,
    expectedAt: isPurchase ? draft.expectedAt || null : null,
    note: draft.note.trim() || null,
    items: linesToSend(draft).map((line) => ({
      variantId: line.variantId,
      quantity: parseCount(line.quantity) ?? 0,
      unitCost: isPurchase ? parseCount(line.unitCost) : null,
    })),
  };
}

/** Bắt lỗi thấy được ngay trên trình duyệt. Backend vẫn kiểm tra lại hết. */
export function checkDraft(draft: Draft): DocErrors {
  const errors: DocErrors = {};
  const { type, lines } = draft;
  if (type === "PURCHASE" && !draft.supplierId) errors.supplierId = "Chọn nhà cung cấp";
  if (type === "TRANSFER" && !draft.toWarehouseId) errors.toWarehouseId = "Chọn kho nhận";
  if (type === "DISPOSAL" && !draft.note.trim()) errors.note = "Ghi lý do huỷ, để sau này còn tra lại được";
  if (linesToSend(draft).length === 0) errors.lines = type === "STOCKTAKE" ? "Chưa đếm món nào" : "Phiếu chưa có món nào";
  if (lines.length > MAX_LINES) errors.lines = "Một phiếu tối đa 1.000 món, hãy chia ra nhiều phiếu";
  for (const line of lines) {
    const quantity = parseCount(line.quantity);
    if (type === "STOCKTAKE" && line.quantity.trim() === "") continue;
    if (quantity === null) errors[`${line.variantId}.quantity`] = line.quantity.trim() ? "Phải là số nguyên" : "Nhập số lượng";
    else if (quantity === 0 && type !== "STOCKTAKE") errors[`${line.variantId}.quantity`] = "Phải lớn hơn 0";
    if (type === "PURCHASE" && parseCount(line.unitCost) === null) errors[`${line.variantId}.unitCost`] = line.unitCost.trim() ? "Phải là số nguyên" : "Nhập giá, hàng tặng thì ghi 0";
  }
  return errors;
}

/**
 * Backend báo lỗi theo số thứ tự, ví dụ `items[2].quantity`. Đổi sang mã biến thể để tô đúng dòng dù bảng xếp kiểu khác.
 * @param order các dòng theo thứ tự backend đang đếm: lúc lưu là thứ tự đã gửi, lúc hoàn tất là thứ tự của phiếu đã lưu
 */
export function fromApiError(error: ApiError, order: { variantId: number }[]): DocErrors {
  const errors: DocErrors = {};
  for (const { field, message } of error.fields ?? []) {
    const [, index, name] = /^items\[(\d+)\]\.(\w+)$/.exec(field) ?? [];
    const line = index ? order[Number(index)] : undefined;
    // Lỗi của cả dòng ("Không có mặt hàng này") nằm dưới ô số lượng, vì mã hàng không phải ô gõ được
    errors[line ? `${line.variantId}.${name === "unitCost" ? name : "quantity"}` : field] = message;
  }
  return errors;
}

export const difference = (line: Line) => {
  const counted = parseCount(line.quantity);
  return line.systemQty === null || counted === null ? null : counted - line.systemQty;
};

export function summarize({ type, lines }: Pick<Draft, "type" | "lines">) {
  const counts = lines.map((line) => parseCount(line.quantity) ?? 0);
  const differences = lines.map((line) => (type === "STOCKTAKE" ? (difference(line) ?? 0) : 0));
  return {
    pieces: counts.reduce((sum, n) => sum + n, 0),
    amount: lines.reduce((sum, line, i) => sum + counts[i] * (parseCount(line.unitCost) ?? 0), 0),
    missing: differences.filter((d) => d < 0).length,
    extra: differences.filter((d) => d > 0).length,
  };
}

export type PastedRow = { code: string; quantity: string; unitCost: string };

/** Đọc bảng chép từ Excel: mỗi dòng `SKU`, `số lượng`, `giá`. Dòng nào không đọc được thì nói rõ vì sao. */
export function parsePasted(text: string): { rows: PastedRow[]; problems: string[] } {
  const rows: PastedRow[] = [];
  const problems: string[] = [];
  const seen = new Map<string, number>();
  text.split(/\r?\n/).forEach((raw, i) => {
    if (!raw.trim()) return;
    const [code = "", quantity = "", unitCost = ""] = (raw.includes("\t") ? raw.split("\t") : raw.trim().split(/\s+/)).map((cell) => cell.trim());
    const key = code.toUpperCase();
    const first = seen.get(key);
    if (!code) problems.push(`Dòng ${i + 1}: thiếu SKU`);
    else if (first) problems.push(`Dòng ${i + 1}: ${code} đã có ở dòng ${first}`);
    else if (parseCount(quantity) === null) problems.push(`Dòng ${i + 1}: ${code} có số lượng "${quantity}" không phải số nguyên`);
    else if (unitCost && parseCount(unitCost) === null) problems.push(`Dòng ${i + 1}: ${code} có giá "${unitCost}" không phải số nguyên`);
    else {
      seen.set(key, i + 1);
      rows.push({ code, quantity, unitCost });
    }
  });
  return { rows, problems };
}

/** Món cần nhập, chuyển từ trang tồn kho sang phiếu mới qua đường dẫn: `R-10K:400,C-104:0`. SKU không chứa `:` và `,`. */
export const encodeItems = (items: { sku: string; quantity: number }[]) => items.map(({ sku, quantity }) => `${sku}:${quantity}`).join(",");

export const decodeItems = (text: string) =>
  text
    .split(",")
    .filter(Boolean)
    .map((pair) => {
      const [sku, quantity] = pair.split(":");
      return { sku, quantity: Number(quantity) || 0 };
    });
