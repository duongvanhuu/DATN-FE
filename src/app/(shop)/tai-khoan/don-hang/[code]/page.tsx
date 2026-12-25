import type { Metadata } from "next";
import { Suspense } from "react";

import { SectionSkeleton } from "@/features/account/components/section";
import { SignedInOnly } from "@/features/account/components/signed-in-only";
import { OrderDetail } from "@/features/order/components/order-detail";

export const metadata: Metadata = { title: "Đơn hàng" };

type Props = PageProps<"/tai-khoan/don-hang/[code]">;

export default function MyOrderPage({ params }: Props) {
  return (
    <Suspense fallback={<SectionSkeleton />}>
      <MyOrder params={params} />
    </Suspense>
  );
}

/** Email của thành viên trỏ vào đây. Chưa đăng nhập thì đăng nhập xong quay lại đúng đơn này. */
async function MyOrder({ params }: Pick<Props, "params">) {
  const { code } = await params;
  return (
    <SignedInOnly path={`/tai-khoan/don-hang/${code}`}>
      <OrderDetail key={code} code={code} />
    </SignedInOnly>
  );
}
