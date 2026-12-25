"use client";

import { type QueryKey, useQueryClient } from "@tanstack/react-query";

import { refreshStorefront } from "./refresh-storefront";

/** Việc làm sau khi admin lưu thứ khách nhìn thấy: tải lại danh sách đang mở và làm mới trang cửa hàng. */
export function useAfterSave(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey }),
      // Dữ liệu đã lưu xong. Làm mới hỏng thì khách chỉ thấy bản mới chậm hơn, không phải lỗi của người đang lưu
      refreshStorefront().catch(() => undefined),
    ]);
}
