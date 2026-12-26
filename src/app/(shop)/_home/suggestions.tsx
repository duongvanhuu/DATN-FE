import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { ProductGrid } from "@/features/catalog/components/product-card";
import { listProducts, type ProductQuery } from "@/features/catalog/server";

import { ProductTabs } from "./product-tabs";

const TABS: { id: string; label: string; query: ProductQuery }[] = [
  { id: "ban-chay", label: "Bán chạy", query: { sort: "bestselling" } },
  { id: "duoi-30", label: "Dưới 30.000đ", query: { maxPrice: 30_000, sort: "bestselling" } },
  { id: "moi-ve", label: "Mới về kho", query: { sort: "newest" } },
];

export async function Suggestions() {
  const tabs = await Promise.all(
    TABS.map(async ({ id, label, query }) => ({
      id,
      label,
      content: <ProductGrid products={(await listProducts({ ...query, inStock: true, size: 12 })).data} className="lg:grid-cols-6" />,
    })),
  );
  return (
    <section aria-label="Gợi ý hôm nay" className="wrap pt-4 max-sm:px-0">
      <div className="overflow-hidden bg-card sm:rounded-lg">
        <ProductTabs tabs={tabs} />
        <div className="border-t py-3 text-center">
          <Link href="/tim-kiem" className={buttonVariants({ variant: "plain", className: "w-[340px] max-w-[calc(100%-20px)]" })}>
            Xem tất cả sản phẩm
          </Link>
        </div>
      </div>
    </section>
  );
}
