import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { BestSellers } from "@/features/catalog/components/best-sellers";
import { getStore } from "@/features/content/server";
import { CartCheckout } from "@/features/order/components/cart-checkout";
import { CartSkeleton } from "@/features/order/components/cart-skeleton";

export const metadata: Metadata = { title: "Giỏ hàng", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <Breadcrumbs steps={[{ name: "Giỏ hàng" }]} />
      {/* Cao ít nhất một màn hình: giỏ tải xong dài ra thì chân trang vốn đã nằm dưới mép màn hình, không nhảy trước mắt khách */}
      <div className="wrap min-h-dvh pb-4">
        <h1 className="mb-3 text-xl font-bold">Giỏ hàng</h1>
        <Suspense fallback={<CartSkeleton />}>
          <VisitorCheckout />
        </Suspense>
      </div>
    </>
  );
}

/** Đọc cookie ở server để khách vãng lai khỏi phải gọi `/me`, vì chắc chắn nhận 401. */
async function VisitorCheckout() {
  const [jar, { paymentMethods, freeShippingThreshold, loyalty }] = await Promise.all([cookies(), getStore()]);
  return <CartCheckout signedIn={jar.has("access_token")} store={{ paymentMethods, freeShippingThreshold, loyalty }} suggestions={<BestSellers className="px-0" />} />;
}
