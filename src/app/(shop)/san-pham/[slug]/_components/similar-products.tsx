import Image from "next/image";
import Link from "next/link";

import { ProductGrid } from "@/features/catalog/components/product-card";
import { listProducts } from "@/features/catalog/server";
import { formatMoney } from "@/lib/format";

type Props = { category: string; name: string; exclude: number };

/** Lấy dư một món rồi bỏ chính món đang xem. */
async function bestSellers({ category, exclude }: Props, count: number) {
  const { data } = await listProducts({ category, sort: "bestselling", size: count + 1 });
  return data.filter((product) => product.id !== exclude).slice(0, count);
}

/** Cột phải: vài món cùng loại, kèm thông số để khách so nhanh. Điện thoại đã có dãy hàng cuối trang nên bỏ. */
export async function SimilarProducts(props: Props) {
  const products = await bestSellers(props, 5);
  if (products.length === 0) return null;
  return (
    <section className="rounded-lg bg-card px-4 pt-3 pb-1.5 max-lg:hidden">
      <h2 className="mb-2 text-[15px] font-bold">Cùng nhóm {props.name}</h2>
      <ul className="divide-y border-t">
        {products.map((product) => (
          <li key={product.id}>
            <Link href={`/san-pham/${product.slug}`} className="flex gap-2.5 py-2 text-[13px] leading-snug hover:text-primary">
              {product.imageUrl && <Image src={product.imageUrl} alt="" width={68} height={68} className="size-[68px] shrink-0 object-cover" />}
              <span className="min-w-0">
                <span className="line-clamp-2">{product.name}</span>
                <b className="block text-[15px] text-buy">
                  {product.priceTo > product.priceFrom && <span className="text-xs font-normal text-muted-foreground">Từ </span>}
                  {formatMoney(product.priceFrom)}
                </b>
                <span className="block truncate text-muted-foreground">
                  {product.specs
                    .slice(0, 3)
                    .map((spec) => spec.text)
                    .join(", ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export async function BestInGroup(props: Props) {
  const products = await bestSellers(props, 6);
  if (products.length === 0) return null;
  return (
    <section className="wrap pt-4 max-sm:px-1.5">
      <h2 className="mb-2 text-[17px] font-bold max-sm:px-2.5">Bán chạy trong {props.name}</h2>
      <ProductGrid products={products} className="lg:grid-cols-6" />
    </section>
  );
}
