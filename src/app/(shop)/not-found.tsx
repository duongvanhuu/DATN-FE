import type { Metadata } from "next";
import Link from "next/link";

import { Notice } from "@/components/notice";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

export default function ShopNotFound() {
  return (
    <div className="wrap py-6">
      <Notice
        title="Mục này không còn ở cửa hàng"
        action={
          <Link href="/danh-muc" className={buttonVariants()}>
            Xem danh mục
          </Link>
        }
      >
        Sản phẩm có thể đã ngừng bán hoặc đổi tên. Gõ mã linh kiện vào ô tìm ở trên để tìm món tương đương.
      </Notice>
    </div>
  );
}
