import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Notice } from "@/components/notice";
import { formatNumber } from "@/lib/format";

import { type Filter, isRefined, type Scope, toProductQuery } from "../filter-params";
import { getFacets, getPriceCounts, listProducts } from "../server";
import { FilterBar } from "./filter-bar";
import { FilterPanel } from "./filter-panel";
import { Pagination } from "./pagination";
import { ProductGrid } from "./product-card";

/** Cột lọc, thanh sắp xếp, lưới hàng, số trang. Dùng chung cho trang danh mục và trang tìm kiếm. */
export async function ProductListing({ path, scope, filter }: { path: string; scope: Scope; filter: Filter }) {
  const query = toProductQuery(filter, scope);
  const [{ data: products, meta }, facets, priceCounts] = await Promise.all([listProducts(query), getFacets(query), getPriceCounts(query)]);
  const { category, ...params } = scope; // danh mục đã nằm trong `path`
  const firstPage = Object.keys(params).length > 0 ? `${path}?${new URLSearchParams(params)}` : path;
  return (
    <div className="group/listing wrap flex items-start gap-2.5 pt-2.5">
      <aside aria-label="Bộ lọc" className="hidden w-[222px] shrink-0 rounded-lg bg-card lg:block">
        <FilterPanel facets={facets} priceCounts={priceCounts} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <FilterBar facets={facets} priceCounts={priceCounts} total={meta.totalItems} searching={scope.q !== undefined} />
        <p className="text-[13px] text-muted-foreground max-lg:px-1 lg:sr-only" aria-live="polite">
          {formatNumber(meta.totalItems)} sản phẩm
        </p>
        <div className="flex flex-col gap-2 transition-opacity group-has-data-[pending=true]/listing:opacity-50">
          {products.length > 0 ? (
            <>
              <ProductGrid products={products} eagerCount={5} isListing className="lg:grid-cols-5" />
              <Pagination path={firstPage} filter={filter} meta={meta} />
            </>
          ) : (
            <EmptyListing filter={filter} scope={scope} firstPage={firstPage} />
          )}
        </div>
      </div>
    </div>
  );
}

/** Không có hàng để hiện vì một trong ba lý do: lọc quá kỹ, mở số trang không có, hoặc không có hàng thật. */
function EmptyListing({ filter, scope: { q, tag }, firstPage }: { filter: Filter; scope: Scope; firstPage: string }) {
  if (isRefined(filter) || filter.page > 1) {
    const refined = isRefined(filter);
    return (
      <Notice
        heading="h2"
        title={refined ? "Không có món nào khớp hết các mục đang chọn" : `Không có trang ${filter.page}`}
        action={
          <Link href={firstPage} className={buttonVariants()}>
            {refined ? "Bỏ hết bộ lọc" : "Về trang đầu"}
          </Link>
        }
      >
        {refined && "Bỏ bớt một mục lọc rồi xem lại."}
      </Notice>
    );
  }
  return (
    <Notice
      heading="h2"
      title={q ? `Không tìm thấy “${q}”` : tag ? "Nhãn này chưa có hàng" : "Nhóm này chưa có hàng"}
      action={
        <Link href="/danh-muc" className={buttonVariants()}>
          Xem tất cả danh mục
        </Link>
      }
    >
      {q ? "Thử mã ngắn hơn, ví dụ “dht22” thay cho “cảm biến dht22 3 chân”, hoặc tìm theo nhóm hàng." : "Xem nhóm khác, hoặc gọi cửa hàng để hỏi món bạn cần."}
    </Notice>
  );
}

/** Giữ chỗ trong lúc tải để trang không nhảy. */
export function ListingSkeleton() {
  return (
    <div className="wrap flex gap-2.5 pt-2.5" aria-hidden="true">
      <div className="hidden h-[600px] w-[222px] shrink-0 rounded-lg bg-card lg:block" />
      <div className="flex-1">
        <div className="h-[50px] rounded-lg bg-card" />
        <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-5">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="h-[346px] animate-pulse rounded-md bg-card" />
          ))}
        </div>
      </div>
    </div>
  );
}
