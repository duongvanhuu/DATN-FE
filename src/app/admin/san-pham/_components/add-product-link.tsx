"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { useCan } from "@/features/account/hooks";

/** Nhân viên bán hàng và nhân viên kho chỉ xem được hàng, nên không mời họ điền một form mà họ không lưu được. */
export const AddProductLink = () =>
  useCan("product.write") && (
    <Link href="/admin/san-pham/moi" className={buttonVariants()}>
      Thêm sản phẩm
    </Link>
  );
