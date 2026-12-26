import { getRelated } from "@/features/catalog/server";

import { ProductList } from "./product-list";

const LIMIT = 5;

type Props = { slug: string; title: string; note?: string; type: "ALTERNATIVE" | "ACCESSORY" };

/** Hàng thay thế hoặc phụ kiện do cửa hàng chọn. Món còn hàng đứng trước, còn lại giữ thứ tự cửa hàng xếp. */
export async function RelatedProducts({ slug, title, note, type }: Props) {
  const products = await getRelated(slug, type);
  if (products.length === 0) return null;
  return (
    <section className="bg-card px-4 pt-3 pb-1.5 md:rounded-lg">
      <h2 className="text-[15px] font-bold">{title}</h2>
      {note && <p className="text-[13px] text-muted-foreground">{note}</p>}
      <div className="mt-2">
        <ProductList products={products.toSorted((a, b) => Number(b.inStock) - Number(a.inStock)).slice(0, LIMIT)} />
      </div>
    </section>
  );
}
