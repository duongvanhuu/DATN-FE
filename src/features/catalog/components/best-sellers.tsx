import { listProducts } from "../server";
import { ProductRow } from "./product-row";

const COUNT = 6;

type Props = {
  /** Nhóm đang xem. Không có, hoặc nhóm không còn món nào khác, thì lấy bán chạy của cả cửa hàng. */
  group?: { slug: string; name: string };
  /** Các món đã hiện trên trang, không lặp lại */
  exclude?: number[];
  /** Chỗ đặt dãy đã có lề trang thì truyền "px-0" */
  className?: string;
};

/** Nối vào cuối trang ngắn (ít kết quả, giỏ trống) để khách còn thứ xem tiếp. */
export async function BestSellers({ group, exclude = [], className }: Props) {
  const pick = async (category?: string) => {
    const { data } = await listProducts({ category, sort: "bestselling", inStock: true, size: COUNT + exclude.length });
    return data.filter((product) => !exclude.includes(product.id)).slice(0, COUNT);
  };
  const inGroup = group ? await pick(group.slug) : [];
  const products = inGroup.length > 0 ? inGroup : await pick();
  if (products.length === 0) return null;
  return <ProductRow title={group && inGroup.length > 0 ? `Bán chạy trong ${group.name}` : "Đang bán chạy"} products={products} className={className} />;
}
