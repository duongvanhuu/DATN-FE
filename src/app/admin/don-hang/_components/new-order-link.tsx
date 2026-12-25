"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { useCan } from "@/features/account/hooks";

export const NewOrderLink = () =>
  useCan("order.process") && (
    <Link href="/admin/don-hang/moi" className={buttonVariants()}>
      Tạo đơn
    </Link>
  );
