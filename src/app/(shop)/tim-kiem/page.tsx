import type { Metadata } from "next";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ListingSkeleton, ProductListing } from "@/features/catalog/components/product-listing";
import { loadFilter } from "@/features/catalog/filter-params";
import { getTagName } from "@/features/catalog/server";

type Props = PageProps<"/tim-kiem">;

/** ?q=a&q=b thì lấy cái đầu. Backend nhận tối đa 100 ký tự. */
const first = (value: string | string[] | undefined) => String([value].flat()[0] ?? "").trim().slice(0, 100);

/** Tên thẻ trình duyệt có từ khoá, để mở nhiều thẻ tìm kiếm vẫn biết thẻ nào tìm gì. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = first((await searchParams).q);
  return { title: q ? `Tìm “${q}”` : "Tìm kiếm", robots: { index: false, follow: true } };
}

export default function SearchPage({ searchParams }: Props) {
  return (
    <>
      <Breadcrumbs steps={[{ name: "Tìm kiếm" }]} />
      <Suspense
        fallback={
          <>
            <div className="wrap" aria-hidden="true">
              <div className="my-1 h-5 w-56 animate-pulse rounded-sm bg-border" />
            </div>
            <ListingSkeleton />
          </>
        }
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Results({ searchParams }: Pick<Props, "searchParams">) {
  const [params, filter] = await Promise.all([searchParams, loadFilter(searchParams)]);
  const [q, tag] = [first(params.q), first(params.tag)];
  return (
    <>
      <h1 className="wrap text-xl font-bold">{q ? `Kết quả cho “${q}”` : tag ? await getTagName(tag) : "Tất cả sản phẩm"}</h1>
      <Suspense fallback={<ListingSkeleton />}>
        <ProductListing path="/tim-kiem" scope={{ ...(q && { q }), ...(tag && { tag }) }} filter={filter} />
      </Suspense>
    </>
  );
}
