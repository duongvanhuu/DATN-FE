import { SectionHead } from "@/components/section-head";
import { ProductRow } from "@/features/catalog/components/product-row";
import { listProducts } from "@/features/catalog/server";

import { ProductList } from "./product-list";

type Props = { category: string; name: string; exclude: number };

const SIMILAR = 4;

/** Lấy dư ra rồi bỏ món đang xem và các món đã hiện. */
async function bestSellers(category: string, exclude: number[], count: number) {
  const { data } = await listProducts({ category, sort: "bestselling", size: count + exclude.length });
  return data.filter((product) => !exclude.includes(product.id)).slice(0, count);
}

/** Vài món cùng loại, kèm thông số để khách so nhanh. Điện thoại đã có dãy hàng cuối trang nên bỏ. */
export async function SimilarProducts(props: Props) {
  const products = await bestSellers(props.category, [props.exclude], SIMILAR);
  if (products.length === 0) return null;
  return (
    <section className="@container px-4 pt-4 pb-2 max-md:hidden">
      <SectionHead title={`Cùng nhóm ${props.name}`} />
      <ProductList products={products} />
    </section>
  );
}

/**
 * Dãy cuối trang. Từ máy tính bảng, ngay phía trên đã có "Cùng nhóm" (`above` là nhóm đó) nên bỏ các món ấy ra cho khỏi lặp.
 * Điện thoại không có "Cùng nhóm", nên dựng thêm một bản đủ món chỉ hiện ở điện thoại.
 */
export async function BestInGroup({ category, name, exclude, above }: Props & { above?: string }) {
  const title = `Bán chạy trong ${name}`;
  const shown = above ? await bestSellers(above, [exclude], SIMILAR) : [];
  const [all, rest] = await Promise.all([bestSellers(category, [exclude], 6), bestSellers(category, [exclude, ...shown.map(({ id }) => id)], 6)]);
  if (shown.length === 0) return all.length > 0 ? <ProductRow title={title} products={all} /> : null;
  return (
    <>
      {all.length > 0 && <ProductRow title={title} products={all} className="md:hidden" />}
      {rest.length > 0 && <ProductRow title={title} products={rest} className="max-md:hidden" />}
    </>
  );
}
