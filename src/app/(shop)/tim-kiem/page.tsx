import type { Metadata } from "next";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingSkeleton, ProductListing } from "@/features/catalog/components/product-listing";
import { loadFilter } from "@/features/catalog/filter-params";

type Props = PageProps<"/tim-kiem">;

export const metadata: Metadata = { title: "Tìm kiếm", robots: { index: false, follow: true } };

export default function SearchPage({ searchParams }: Props) {
  return (
    <>
      <Breadcrumbs steps={[{ name: "Tìm kiếm" }]} />
      <Suspense fallback={<ListingSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Results({ searchParams }: Pick<Props, "searchParams">) {
  const [params, filter] = await Promise.all([searchParams, loadFilter(searchParams)]);
  // ?q=a&q=b thì lấy cái đầu. Backend nhận tối đa 100 ký tự
  const q = String([params.q].flat()[0] ?? "").trim().slice(0, 100);
  return (
    <>
      <h1 className="wrap text-xl font-bold">{q ? `Kết quả cho “${q}”` : "Tất cả sản phẩm"}</h1>
      <Suspense fallback={<ListingSkeleton />}>
        <ProductListing path="/tim-kiem" scope={q ? { q } : {}} filter={filter} />
      </Suspense>
    </>
  );
}
