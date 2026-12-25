"use client";

import { Notice } from "@/components/notice";
import { Button } from "@/components/ui/button";

export default function ShopError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="wrap py-6">
      <Notice title="Trang này đang gặp lỗi" action={<Button onClick={() => retry()}>Thử lại</Button>}>
        Cửa hàng chưa lấy được dữ liệu. Thử lại sau vài giây, nếu vẫn lỗi thì gọi số ở chân trang.
      </Notice>
    </div>
  );
}
