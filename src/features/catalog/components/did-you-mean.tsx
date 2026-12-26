"use client";

import Link from "next/link";

import { useSuggestionFor } from "../hooks";

/**
 * Hỏi lại khi khách gõ nhầm: "Có phải bạn tìm arduino?". Backend chỉ trả gợi ý khi từ khoá đã sửa tìm ra hàng.
 * Gọi từ trình duyệt chứ không gọi lúc dựng trang, để giới hạn số lần gọi API tính theo từng khách.
 */
export function DidYouMean({ keyword }: { keyword: string }) {
  const { data } = useSuggestionFor(keyword);
  if (!data?.didYouMean) return null;
  return (
    <p className="mb-2 text-base text-foreground">
      Có phải bạn tìm{" "}
      <Link href={`/tim-kiem?q=${encodeURIComponent(data.didYouMean)}`} className="font-bold text-link underline">
        {data.didYouMean}
      </Link>
      ?
    </p>
  );
}
