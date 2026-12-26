import { ProductGrid } from "@/features/catalog/components/product-card";
import { listProducts } from "@/features/catalog/server";

import { ProductList } from "./product-list";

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
      <ProductList products={products} />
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
