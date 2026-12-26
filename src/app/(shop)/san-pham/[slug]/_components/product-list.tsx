import Image from "next/image";
import Link from "next/link";

import type { ProductCard } from "@/lib/api-types";
import { formatMoney } from "@/lib/format";

/** Danh sách dọc cho cột bên phải: ảnh nhỏ, tên, giá và vài thông số để khách so nhanh. */
export function ProductList({ products }: { products: ProductCard[] }) {
  return (
    <ul className="grid gap-x-6 @xl:grid-cols-2">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <Link href={`/san-pham/${product.slug}`} className="flex gap-3 py-2 text-[13px] leading-snug hover:text-primary">
            {product.imageUrl && <Image src={product.imageUrl} alt="" width={68} height={68} className="size-[68px] shrink-0 object-cover" />}
            <span className="min-w-0">
              <span className="line-clamp-2">{product.name}</span>
              <b className="block text-[15px] text-buy">
                {product.priceTo > product.priceFrom && <span className="text-xs font-normal text-muted-foreground">Từ </span>}
                {formatMoney(product.priceFrom)}
              </b>
              <span className="block truncate text-muted-foreground">{[...(product.inStock ? [] : ["Hết hàng"]), ...product.specs.slice(0, 3).map((spec) => spec.text)].join(", ")}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
