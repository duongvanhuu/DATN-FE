import { listProducts } from "@/features/catalog/server";
import { formatMoney } from "@/lib/format";

/** Giá thấp nhất đang bán của một nhóm. Banner lấy ở đây để không ghi số tay rồi quên sửa khi đổi giá. */
export async function PriceFrom({ category, className }: { category: string; className?: string }) {
  const { data } = await listProducts({ category, sort: "price", size: 1 });
  return data[0] && <span className={className}>từ {formatMoney(data[0].priceFrom)}</span>;
}
