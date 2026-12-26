import { z } from "zod";

import type { CheckoutValues } from "./checkout";

const STORAGE_KEY = "bon-vach:form-dat-hang";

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

export const clearDraft = () => sessionStorage.removeItem(STORAGE_KEY);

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
