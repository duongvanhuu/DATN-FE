"use client";

import type { PageMeta } from "@/lib/api-types";
import { formatNumber } from "@/lib/format";

import { Button } from "./button";

/** Phân trang trong trang quản trị. Trang cho khách dùng `Pagination` của catalog, vì Google cần link thật. */
export function Pager({ meta, onPage }: { meta: PageMeta; onPage: (page: number) => void }) {
  if (meta.totalItems === 0) return null;
  const from = (meta.page - 1) * meta.size + 1;
  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <span className="text-muted-foreground">
        {formatNumber(from)} tới {formatNumber(Math.min(meta.page * meta.size, meta.totalItems))} trong {formatNumber(meta.totalItems)}
      </span>
      <span className="flex gap-2">
        <Button variant="plain" size="sm" disabled={meta.page <= 1} onClick={() => onPage(meta.page - 1)}>
          Trang trước
        </Button>
        <Button variant="plain" size="sm" disabled={meta.page >= meta.totalPages} onClick={() => onPage(meta.page + 1)}>
          Trang sau
        </Button>
      </span>
    </div>
  );
}
