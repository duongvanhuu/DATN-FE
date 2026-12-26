"use client";

import type { ComponentProps } from "react";

import { Notice } from "@/components/notice";
import type { PageMeta } from "@/lib/api-types";

import { Button } from "./button";

type Props = Omit<ComponentProps<typeof Notice>, "heading"> & { meta: PageMeta; onFirstPage: () => void };

/** Báo danh sách trống. Trống ở trang sau thì chỉ là mục cuối của trang đó vừa được xử lý, không phải là chẳng còn gì. */
export function EmptyList({ meta, onFirstPage, ...notice }: Props) {
  if (meta.page === 1) return <Notice heading="h2" {...notice} />;
  return <Notice heading="h2" title={`Trang ${meta.page} không còn mục nào`} action={<Button onClick={onFirstPage}>Về trang đầu</Button>} />;
}
