"use client";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";

/** Nằm trong khung quản trị, nên menu vẫn còn để nhân viên sang trang khác làm tiếp. */
export default function AdminError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Notice title="Trang này đang gặp lỗi" action={<Button onClick={() => retry()}>Thử lại</Button>}>
      Việc đang làm dở chưa được lưu. Thử lại, nếu vẫn lỗi thì tải lại trang hoặc mở mục khác trong menu.
    </Notice>
  );
}
