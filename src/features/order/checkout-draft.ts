import { z } from "zod";

import type { CheckoutValues } from "./checkout";

const STORAGE_KEY = "bon-vach:form-dat-hang";
const COUPON_KEY = "bon-vach:ma-giam-gia";

const draft = z.object({
  owner: z.string(),
  values: z.object({
    fulfillmentType: z.enum(["DELIVERY", "PICKUP"]),
    customerName: z.string(),
    customerPhone: z.string(),
    customerEmail: z.string(),
    shippingAddress: z.object({ provinceId: z.number(), wardId: z.number(), street: z.string() }),
    warehouseId: z.number(),
    customerNote: z.string(),
    wantsInvoice: z.boolean(),
    invoice: z.object({ companyName: z.string(), taxCode: z.string(), address: z.string(), email: z.string() }),
  }),
});

/** Mọi ô trừ ô đồng ý chính sách: đồng ý là việc khách phải tự làm ở mỗi đơn. */
type Draft = Omit<CheckoutValues, "accepted">;

/**
 * Nhớ những gì khách đã gõ, để tải lại trang hoặc quay ra xem hàng rồi trở lại không phải gõ lại từ đầu.
 * Dùng sessionStorage để đóng thẻ là mất, vì trong đó có tên, điện thoại và địa chỉ.
 *
 * @param owner người đang đăng nhập. Người khác đăng nhập trên cùng thẻ thì không được thấy
 */
export function saveDraft(owner: string, { accepted, ...values }: CheckoutValues) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ owner, values }));
}

export const loadDraft = (owner: string) => readDraft(sessionStorage.getItem(STORAGE_KEY), owner);

export function clearDraft() {
  sessionStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(COUPON_KEY);
}

/** Mã giảm giá đang áp cũng phải còn sau khi tải lại trang, như địa chỉ. Server kiểm lại mã ở mỗi lần tính tiền. */
export function saveCoupon(owner: string, code: string) {
  if (code) sessionStorage.setItem(COUPON_KEY, JSON.stringify({ owner, code }));
  else sessionStorage.removeItem(COUPON_KEY);
}

export const loadCoupon = (owner: string) => readCoupon(sessionStorage.getItem(COUPON_KEY), owner);

/** Chuỗi rỗng khi chưa có hoặc của người khác. */
export function readCoupon(raw: string | null, owner: string): string {
  if (!raw) return "";
  try {
    const { data } = z.object({ owner: z.string(), code: z.string().max(50) }).safeParse(JSON.parse(raw));
    return data?.owner === owner ? data.code : "";
  } catch {
    return "";
  }
}

/** null khi chưa có, của người khác, hoặc lưu từ bản cũ có các ô khác bây giờ. */
export function readDraft(raw: string | null, owner: string): Draft | null {
  if (!raw) return null;
  try {
    const { data } = draft.safeParse(JSON.parse(raw));
    return data?.owner === owner ? data.values : null;
  } catch {
    return null;
  }
}
