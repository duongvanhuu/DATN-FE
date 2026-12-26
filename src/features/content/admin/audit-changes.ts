import { REFUND_METHOD, REFUND_STATUS } from "@/features/order/admin/refund-work";
import { ATTEMPT_STATUS } from "@/features/order/labels";
import type { AuditLog } from "@/lib/api-types";
import { formatDate, formatDateTime, formatMoney, formatNumber } from "@/lib/format";

import { POLICIES } from "../policies";
import { METHODS_KEY, SETTING_GROUPS } from "./setting-fields";

export const ACTIONS: Record<string, string> = {
  PRODUCT_PRICE_CHANGED: "Đổi giá sản phẩm",
  PRODUCT_DELETED: "Xoá sản phẩm",
  PRODUCTS_IMPORTED: "Nhập sản phẩm từ Excel",
  STOCK_DOCUMENT_COMPLETED: "Hoàn tất phiếu kho",
  STOCK_DOCUMENT_CANCELLED: "Huỷ phiếu kho",
  ORDER_EDITED: "Sửa đơn hàng",
  INVOICE_ISSUED: "Ghi số hoá đơn",
  PAYMENT_CONFIRMED: "Ghi nhận đã nhận tiền",
  PAYMENT_REJECTED: "Đóng khoản không có tiền",
  REFUND_CREATED: "Tạo lệnh hoàn tiền",
  REFUND_CONFIRMED: "Xác nhận đã hoàn tiền",
  REFUND_CANCELLED: "Bỏ lệnh hoàn tiền",
  COUPON_CREATED: "Tạo mã giảm giá",
  COUPON_UPDATED: "Sửa mã giảm giá",
  CUSTOMER_UPDATED: "Sửa khách hàng",
  POINTS_ADJUSTED: "Cộng, trừ điểm của khách",
  SHIPPING_RATES_CHANGED: "Đổi phí giao hàng",
  STAFF_CREATED: "Thêm nhân viên",
  STAFF_UPDATED: "Sửa nhân viên",
  MFA_RESET: "Gỡ xác thực 2 bước",
  ROLE_PERMISSIONS_CHANGED: "Đổi quyền của vai trò",
  SETTINGS_CHANGED: "Đổi cấu hình",
  POLICY_PUBLISHED: "Đăng chính sách",
  QUESTION_HIDDEN: "Ẩn câu hỏi, trả lời",
  QUESTION_SHOWN: "Hiện lại câu hỏi, trả lời",
};

export const ENTITY_TYPES: Record<string, string> = {
  PRODUCT: "Sản phẩm",
  IMPORT_JOB: "Lần nhập Excel",
  STOCK_DOCUMENT: "Phiếu kho",
  ORDER: "Đơn hàng",
  PAYMENT: "Thanh toán",
  REFUND: "Hoàn tiền",
  COUPON: "Mã giảm giá",
  SHIPPING_RATE: "Phí giao hàng",
  USER: "Tài khoản",
  ROLE: "Vai trò",
  SETTING: "Cấu hình",
  POLICY: "Chính sách",
  QUESTION: "Hỏi đáp",
};

/** Tên trường và giá trị trong JSON → chữ cho người đọc. */
const WORDS: Record<string, string> = {
  code: "Mã",
  name: "Tên",
  price: "Giá bán",
  compareAtPrice: "Giá gạch",
  priceTiers: "Giá theo số lượng",
  fullName: "Họ tên",
  roles: "Vai trò",
  status: "Trạng thái",
  permissions: "Quyền",
  type: "Loại",
  version: "Phiên bản",
  title: "Tiêu đề",
  content: "Nội dung",
  effectiveFrom: "Áp dụng từ",
  fileName: "Tệp",
  created: "Thêm mới",
  updated: "Cập nhật",
  totalAmount: "Tổng tiền",
  shippingAddress: "Địa chỉ giao",
  internalNote: "Ghi chú nội bộ",
  invoiceNo: "Số hoá đơn",
  issuedAt: "Ngày hoá đơn",
  orderCode: "Đơn hàng",
  amount: "Số tiền",
  reference: "Mã giao dịch",
  rates: "Bảng phí",
  method: "Cách hoàn",
  reason: "Lý do",
  customerGroup: "Nhóm khách",
  points: "Điểm",
  note: "Lý do",
  discountType: "Loại",
  discountValue: "Mức giảm",
  maxDiscount: "Giảm nhiều nhất",
  minOrderAmount: "Đơn từ",
  usageLimit: "Tổng số lượt",
  perUserLimit: "Lượt mỗi khách",
  customerGroupId: "Nhóm khách số",
  firstOrderOnly: "Chỉ đơn đầu tiên",
  isPublic: "Hiện ở giỏ hàng",
  startsAt: "Bắt đầu",
  endsAt: "Kết thúc",
  isActive: "Đang bật",
  categoryIds: "Danh mục số",
  productIds: "Sản phẩm số",
  PERCENT: "Phần trăm",
  FIXED: "Số tiền",
  FREE_SHIPPING: "Miễn phí giao hàng",
  ...REFUND_METHOD,
  ACTIVE: "Đang hoạt động",
  LOCKED: "Đã khoá",
  ...ATTEMPT_STATUS,
  ...Object.fromEntries(SETTING_GROUPS.flatMap((group) => group.fields.map((field) => [field.key, field.label]))),
  [METHODS_KEY]: "Cách thanh toán",
  ...Object.fromEntries(POLICIES.map((policy) => [policy.type, policy.label])),
};

export type Change = { label: string; before: string | null; after: string | null };

type Data = Record<string, unknown>;

const isData = (value: unknown): value is Data => typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Nhật ký lưu JSON tuỳ loại việc. Đổi thành từng dòng "cái gì: cũ → mới".
 *
 * @param extraWords chữ thay cho mã mà chỉ backend biết, như tên của từng quyền
 */
export function describeChanges({ before, after, entityType }: Pick<AuditLog, "before" | "after"> & Partial<Pick<AuditLog, "entityType">>, extraWords: Record<string, string> = {}): Change[] {
  const old = before ?? {};
  const now = after ?? {};
  // SUCCEEDED của lần khách trả là "đã nhận tiền", của lần hoàn là "đã hoàn"
  const statuses: Record<string, string> = entityType === "REFUND" ? REFUND_STATUS : {};
  const translate = (word: string) => extraWords[word] ?? statuses[word] ?? WORDS[word] ?? word;
  return [...new Set([...Object.keys(old), ...Object.keys(now)])].flatMap((key) => {
    // Đổi giá: hai danh sách loại hàng song song, mỗi loại một nhóm dòng riêng
    if (key === "variants") return variantChanges(old[key], now[key]);
    if (JSON.stringify(old[key] ?? null) === JSON.stringify(now[key] ?? null)) return [];
    // Mã giảm giá lưu cả mã, chỉ nói những ô đã đổi
    if (key === "coupon") return describeChanges({ before: isData(old[key]) ? old[key] : null, after: isData(now[key]) ? now[key] : null }, extraWords);
    const label = translate(key);
    if (key === "rates") return [{ label, before: null, after: difference(ratesText(old[key], translate), ratesText(now[key], translate), String) }];
    // Danh sách quyền rất dài, chỉ nói bỏ gì và thêm gì
    if (isListOfText(old[key]) && isListOfText(now[key])) return [{ label, before: null, after: difference(old[key], now[key], translate) }];
    const change = { label, before: toText(key, old[key], translate), after: toText(key, now[key], translate) };
    return change.before === null && change.after === null ? [] : [change];
  });
}

function variantChanges(before: unknown, after: unknown): Change[] {
  if (!Array.isArray(before) || !Array.isArray(after)) return [];
  return after.flatMap((now: unknown, i) => {
    const was: unknown = before[i];
    if (!isData(was) || !isData(now)) return [];
    return describeChanges({ before: was, after: now }).map((change) => ({ ...change, label: `${change.label} ${String(now.sku)}` }));
  });
}

const isListOfText = (value: unknown): value is string[] => Array.isArray(value) && value.every((item) => typeof item === "string");

function difference(before: string[], after: string[], translate: (word: string) => string) {
  const added = after.filter((item) => !before.includes(item)).map(translate);
  const removed = before.filter((item) => !after.includes(item)).map(translate);
  return [added.length > 0 && `thêm ${added.join(", ")}`, removed.length > 0 && `bỏ ${removed.join(", ")}`].filter(Boolean).join("; ");
}

const MONEY = ["amount", "maxDiscount", "minOrderAmount"];
const TIMES = ["effectiveFrom", "startsAt", "endsAt"];

function toText(key: string, value: unknown, translate: (word: string) => string): string | null {
  if (value === undefined || value === null || value === "") return null;
  if (key === "priceTiers" && Array.isArray(value)) return tiersText(value);
  if (isListOfText(value)) return value.map(translate).join(", ") || null;
  if (Array.isArray(value)) return value.join(", ") || null;
  if (typeof value === "number") return MONEY.includes(key) ? formatMoney(value) : formatNumber(value);
  if (typeof value === "boolean") return value ? "có" : "không";
  if (typeof value !== "string") return JSON.stringify(value);
  if (key === "issuedAt") return formatDate(value);
  return TIMES.includes(key) ? formatDateTime(value) : translate(value);
}

/** Mỗi mức phí một câu. Bảng phí lưu cả bảng, nên so hai bảng rồi chỉ nói mức nào thêm, mức nào bỏ. */
const ratesText = (rates: unknown, translate: (word: string) => string) =>
  (Array.isArray(rates) ? rates : [])
    .filter(isData)
    .map(({ provinceId, maxWeightGram, fee, minDays, maxDays }) => `${translate(provinceKey(provinceId))} tới ${formatNumber(Number(maxWeightGram))}g ${formatMoney(Number(fee))} (${String(minDays)}–${String(maxDays)} ngày)`);

/** Nhật ký chỉ có số của tỉnh. Nơi gọi đưa tên tỉnh vào `extraWords` bằng khoá này. */
export const provinceKey = (id: unknown) => (typeof id === "number" ? `tỉnh số ${id}` : "các tỉnh còn lại");

const tiersText = (tiers: unknown[]) =>
  tiers
    .filter(isData)
    .map((tier) => `từ ${String(tier.minQuantity)}: ${formatNumber(Number(tier.price))}`)
    .join("; ") || null;
