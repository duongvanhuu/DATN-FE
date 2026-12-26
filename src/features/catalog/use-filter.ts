"use client";

import { useQueryStates } from "nuqs";
import { addTransitionType, useTransition } from "react";

import { filterParams } from "./filter-params";

/**
 * Đọc và đổi bộ lọc trên URL. `history: "push"` để nút quay lại bỏ từng mục lọc, thay vì rời khỏi trang.
 * Đổi mục lọc nào cũng về trang 1, vì trang đang xem có thể không còn.
 */
export function useFilter() {
  const [isPending, startTransition] = useTransition();
  // Đánh dấu lần đổi này là "loc" để chỉ khi đó các thẻ hàng mới trượt, xem ProductGrid
  const refilter = (action: () => void) =>
    startTransition(() => {
      addTransitionType("loc");
      action();
    });
  const [filter, setFilter] = useQueryStates(filterParams, { shallow: false, history: "push", startTransition: refilter as typeof startTransition });
  const update = (patch: Parameters<typeof setFilter>[0]) => void setFilter({ page: null, ...(patch as object) });
  return { filter, update, isPending };
}

export const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
