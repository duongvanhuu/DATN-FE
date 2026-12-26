import { RailHead } from "@/components/section-head";
import type { ProductCard as Product } from "@/lib/api-types";

import { ProductGrid } from "./product-card";

/** Một dãy hàng gợi ý: nhãn tầng rồi lưới sáu cột, cùng một mặt trắng. */
export function ProductRow({ title, products }: { title: string; products: Product[] }) {
  return (
    <section aria-label={title} className="wrap pt-4 max-sm:px-0">
      <div className="overflow-clip bg-card sm:rounded-lg">
        <RailHead title={title} />
        <ProductGrid products={products} className="lg:grid-cols-6" />
      </div>
    </section>
  );
}
