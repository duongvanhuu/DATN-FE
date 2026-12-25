"use server";

import { updateTag } from "next/cache";
import { cookies } from "next/headers";

import { api, unwrap } from "./api-client";

/**
 * Cửa hàng nhớ sẵn danh mục, giá, chính sách vài phút tới một giờ. Admin lưu xong thì gọi hàm này để khách thấy bản mới ngay.
 * Ai cũng gửi yêu cầu tới hàm này được, nên phải hỏi lại backend xem có đúng là nhân viên không.
 */
export async function refreshStorefront() {
  const { data: me } = await unwrap(api.GET("/me", { headers: { cookie: (await cookies()).toString() } }));
  if (me.userType !== "STAFF") return;
  for (const tag of ["categories", "products", "store", "policies"]) updateTag(tag);
}
