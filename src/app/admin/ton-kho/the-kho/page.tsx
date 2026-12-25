import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { StockCard } from "@/features/inventory/admin/components/stock-card";

import { AdminHeading } from "../../_components/admin-heading";

export const metadata: Metadata = { title: "Thẻ kho" };
export const instant = false;

/** `?sku=R-10K`. SKU có thể chứa dấu `/` nên không nằm trong đường dẫn. */
export default function StockCardPage() {
  return (
    <>
      <AdminHeading title="Thẻ kho">
        <Link href="/admin/ton-kho" className={buttonVariants({ variant: "link", size: "inline" })}>
          Về tồn kho
        </Link>
      </AdminHeading>
      <StockCard />
    </>
  );
}
