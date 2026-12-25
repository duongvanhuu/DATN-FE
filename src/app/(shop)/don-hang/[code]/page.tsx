import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { GuestOrder } from "@/features/order/components/order-detail";

export const metadata: Metadata = { title: "Đơn hàng", robots: { index: false, follow: false } };

type Props = PageProps<"/don-hang/[code]">;

/** Email của khách không có tài khoản trỏ vào đây, dạng `/don-hang/{mã đơn}#{mã xem đơn}`. */
export default function GuestOrderPage({ params }: Props) {
  return (
    <div className="wrap py-3">
      <Suspense fallback={<SectionSkeleton />}>
        <Guest params={params} />
      </Suspense>
    </div>
  );
}

async function Guest({ params }: Pick<Props, "params">) {
  const { code } = await params;
  return <GuestOrder key={code} code={code} />;
}
