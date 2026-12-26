import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

import { Notice } from "@/components/notice";
import { LoadingBands } from "@/components/resistor-icon";
import { buttonVariants } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";

import { type Filter, isRefined, type Scope, toProductQuery } from "../filter-params";
import { getFacets, getFilterCounts, listProducts } from "../server";
import { BestSellers } from "./best-sellers";
import { DidYouMean } from "./did-you-mean";
import { FilterBar } from "./filter-bar";
import { FilterPanel } from "./filter-panel";
import { Pagination } from "./pagination";
import { GRID, ProductGrid } from "./product-card";

/** Một hàng lưới ở máy tính. Kết quả chưa đầy một hàng thì nối thêm hàng bán chạy. */
const ROW = 5;

type Props = {
  path: string;
  scope: Scope;
  filter: Filter;
  /** Phần đầu của mặt trắng, ví dụ mô tả và nhóm con của danh mục */
  top?: ReactNode;
  /** Nhóm hàng để lấy bán chạy khi ít kết quả. Trang tìm kiếm không có thì lấy nhóm của kết quả */
  group?: { slug: string; name: string };
};

/** Cột lọc, thanh sắp xếp, lưới hàng, số trang trong một mặt. Dùng chung cho trang danh mục và trang tìm kiếm. */
export async function ProductListing({ path, scope, filter, top, group }: Props) {
  const query = toProductQuery(filter, scope);
  const [{ data: products, meta }, allFacets, counts] = await Promise.all([listProducts(query), getFacets(query), getFilterCounts(query)]);
  const { category, ...params } = scope; // danh mục đã nằm trong `path`
  const facets = category ? allFacets.filter(({ code }) => code !== "category") : allFacets;
  const firstPage = Object.keys(params).length > 0 ? `${path}?${new URLSearchParams(params)}` : path;
  const found = facets.find(({ code }) => code === "category")?.options[0];
  return (
    <>
      {/* Điện thoại: mặt trắng tràn sát hai mép như mọi dãy hàng khác, không thì dãy bán chạy bên dưới rộng hơn mặt này */}
      <div className="group/listing wrap pt-3 max-sm:px-0">
        {/* overflow-clip chứ không phải hidden: hidden tạo khung cuộn, làm chỉ báo "Đang lọc" hết dính */}
        <div className="overflow-clip bg-card sm:rounded-lg">
          {top && <div className="border-b px-4 py-3">{top}</div>}
          <div className="flex">
            <aside aria-label="Bộ lọc" className="hidden w-[222px] shrink-0 border-r lg:block">
              <FilterPanel facets={facets} counts={counts} />
            </aside>
            <div className="min-w-0 flex-1">
              <FilterBar facets={facets} counts={counts} total={meta.totalItems} searching={scope.q !== undefined} />
              <p className="border-b px-3 py-1.5 text-[13px] text-muted-foreground lg:sr-only" aria-live="polite">
                {formatNumber(meta.totalItems)} sản phẩm
              </p>
              {/* Dính dưới đầu trang để thấy được cả khi khách bấm lọc lúc đã cuộn xuống. Chờ 120ms mới hiện, lọc nhanh thì khỏi nháy. */}
              <div aria-hidden="true" className="pointer-events-none sticky top-[72px] z-20 hidden h-0 justify-center group-has-data-[pending=true]/listing:flex">
                <span className="animate-in fade-in fill-mode-backwards mt-3 h-fit rounded-lg bg-card px-4 py-3 shadow-pop delay-120 duration-150">
                  <LoadingBands label="Đang lọc…" />
                </span>
              </div>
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
      </div>
      {meta.totalItems < ROW && <BestSellers group={group ?? (found && { slug: found.value, name: found.label })} exclude={products.map(({ id }) => id)} />}
    </>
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
      {q && q.length >= 2 && <DidYouMean keyword={q} />}
      {q ? "Thử mã ngắn hơn, ví dụ “dht22” thay cho “cảm biến dht22 3 chân”, hoặc tìm theo nhóm hàng." : "Xem nhóm khác, hoặc gọi cửa hàng để hỏi món bạn cần."}
    </Notice>
  );
}

/** Giữ chỗ trong lúc tải để trang không nhảy. */
export function ListingSkeleton({ top }: { top?: ReactNode }) {
  return (
    <div className="wrap pt-3 max-sm:px-0">
      <div className="overflow-clip bg-card sm:rounded-lg">
        {top && <div className="border-b px-4 py-3">{top}</div>}
        <div className="flex" aria-hidden="true">
          <div className="hidden h-[600px] w-[222px] shrink-0 border-r lg:block" />
          <div className="min-w-0 flex-1">
            <div className="flex h-[57px] items-center border-b px-4 lg:h-[51px]">
              <LoadingBands label="Đang tải hàng…" />
            </div>
            <div className="h-[33px] border-b lg:hidden" />
            <div className={cn(GRID, "lg:grid-cols-5")}>
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} className="h-[346px] shadow-[0_0_0_0.5px_var(--border)]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
