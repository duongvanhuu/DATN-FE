import { cn } from "cn";
import Link from "next/link";

import type { PageMeta } from "@/lib/api-types";

import { type Filter, linkTo } from "../filter-params";

/** Số trang là thẻ `<a>` thật để Google đi theo được. */
export function Pagination({ path, filter, meta, params }: { path: string; filter: Filter; meta: PageMeta; params?: Record<string, string> }) {
  if (meta.totalPages <= 1) return null;
  const href = (page: number) => {
    const base = params ? `${path}?${new URLSearchParams(params)}` : path;
    return linkTo(base, { ...filter, page });
  };
  const item = "inline-flex h-9 min-w-9 items-center justify-center rounded-md bg-card px-2 hover:text-primary";
  return (
    <nav aria-label="Trang" className="flex flex-wrap justify-center gap-1.5 pt-2.5 pb-1">
      {pagesAround(meta.page, meta.totalPages).map((page, i) =>
        page === null ? (
          <span key={`gap-${i}`} className="inline-flex h-9 items-center px-1 text-muted-foreground">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={href(page)}
            aria-current={page === meta.page ? "page" : undefined}
            className={cn(item, page === meta.page && "bg-primary text-white hover:text-white")}
          >
            {page}
          </Link>
        ),
      )}
      {meta.page < meta.totalPages && (
        <Link href={href(meta.page + 1)} rel="next" className={cn(item, "px-3.5")}>
          Trang sau
        </Link>
      )}
    </nav>
  );
}

/** 1 … 4 5 6 … 20. null là chỗ dấu ba chấm. */
export function pagesAround(current: number, total: number): (number | null)[] {
  const near = [1, current - 1, current, current + 1, total].filter((p) => p >= 1 && p <= total);
  const pages = [...new Set(near)].sort((a, b) => a - b);
  return pages.flatMap((page, i) => {
    const gap = i === 0 ? 1 : page - pages[i - 1];
    if (gap === 2) return [page - 1, page];
    return gap > 2 ? [null, page] : [page];
  });
}
