import type { Metadata } from "next";
import { Suspense } from "react";

import { PaymentResult } from "@/features/order/components/payment-result";

export const metadata: Metadata = { title: "Kết quả đặt hàng", robots: { index: false } };

export default function PaymentResultPage() {
  return (
    <div className="wrap py-3">
      <Suspense fallback={<div className="h-[60dvh] animate-pulse rounded-lg bg-card" />}>
        <PaymentResult />
      </Suspense>
    </div>
  );
}
