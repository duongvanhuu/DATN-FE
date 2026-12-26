import { cn } from "cn";
import { Star } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { SectionHead } from "@/components/section-head";
import { BuyBox } from "@/features/catalog/components/buy-box";
import { WishlistText } from "@/features/catalog/components/wishlist-button";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { ProductSkeleton } from "@/features/catalog/components/product-skeleton";
import { productJsonLd } from "@/features/catalog/product-json-ld";
import { getOffers, getProduct } from "@/features/catalog/server";
import { ProductQuestions } from "@/features/content/components/product-questions";
import { getPickupLocations, getQuestions, getStore, movedOrNotFound } from "@/features/content/server";
import type { ProductDetail } from "@/lib/api-types";
import { formatCompact, formatMoney, formatNumber, formatRating } from "@/lib/format";

import { DeliveryInfo } from "./_components/delivery-info";
import { BundleContents, Documents, Specs } from "./_components/product-info";
import { RelatedProducts } from "./_components/related-products";
import { BestInGroup, SimilarProducts } from "./_components/similar-products";

type Props = PageProps<"/san-pham/[slug]">;

/** Điện thoại: ảnh, tên, khối mua, rồi thông tin. Từ máy tính bảng: tên ở trên, khối mua là cột phải. */
const LAYOUT =
  "mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-y-3 md:grid-cols-[minmax(0,1fr)_340px] md:grid-rows-[auto_auto_1fr] md:gap-x-3 md:gap-y-0 md:px-3 lg:grid-cols-[minmax(0,1fr)_380px]";

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await getProduct(slug)) ?? (await movedOrNotFound(`/san-pham/${slug}`, searchParams));
  const image = product.images[0]?.url;
  return {
    title: product.metaTitle ?? defaultTitle(product),
    description: product.metaDescription ?? defaultDescription(product),
    // Các link ?sku=... là cùng một trang, Google chỉ nên lưu trang gốc
    alternates: { canonical: `/san-pham/${product.slug}` },
    openGraph: { images: image ? [image] : undefined },
  };
}

function defaultTitle({ name, variants }: ProductDetail) {
  const mpn = variants.length === 1 ? variants[0]?.mpn : null;
  return mpn && !name.includes(mpn) ? `${name} ${mpn}` : name;
}

function defaultDescription({ name, specs, unit, variants }: ProductDetail) {
  const cheapest = variants.toSorted((a, b) => a.price - b.price)[0];
  const tier = cheapest?.tiers[0];
  return [
    `${name}${specs.length > 0 ? `: ${specs.slice(0, 3).map((spec) => `${spec.name.toLowerCase()} ${spec.text}`).join(", ")}` : ""}.`,
    cheapest && `Giá từ ${formatMoney(cheapest.price)}/${unit.toLowerCase()}${tier ? `, mua từ ${formatNumber(tier.minQuantity)} còn ${formatMoney(tier.unitPrice)}` : ""}.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export default function ProductPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton layout={LAYOUT} />}>
      <ProductContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductContent({ params, searchParams }: Props) {
  const { slug } = await params;
  const product = (await getProduct(slug)) ?? (await movedOrNotFound(`/san-pham/${slug}`, searchParams));
  const [offers, store, questions, pickup] = await Promise.all([getOffers(product.variants.map((v) => v.id)), getStore(), getQuestions(slug), getPickupLocations()]);
  const group = product.breadcrumbs.at(-1);
  const root = product.breadcrumbs[0];
  // Hết sạch mọi loại thì hàng thay thế là thứ khách cần nhất, đưa lên ngay dưới khối mua
  const isSoldOut = product.status === "DISCONTINUED" || !offers.some((offer) => offer.isSellable);
  const isShort = !isSoldOut && product.variants.length === 1;
  const alternatives = <RelatedProducts slug={slug} type="ALTERNATIVE" title="Hàng thay thế" note="So kỹ kiểu chân và dòng chịu trước khi thay." />;

  return (
    <>
      <Breadcrumbs steps={[...product.breadcrumbs.map((crumb) => ({ name: crumb.name, href: `/danh-muc/${crumb.slug}` })), { name: product.name }]} />
      <div className={LAYOUT}>
        <header className="max-md:order-2 max-md:-mb-3 max-md:bg-card max-md:px-4 max-md:pt-3 md:col-span-2 md:pb-3">
          <h1 className="text-lg leading-snug font-bold md:text-[21px]">{product.name}</h1>
          <Facts product={product} />
        </header>
        <div className="max-md:order-1">
          <ProductGallery productId={product.id} name={product.name} images={product.images} variants={product.variants} />
        </div>
        <aside className="max-md:order-3 md:row-span-2">
          {/* Dính theo khi đọc thông số bên trái. Màn thấp, có bảng chọn loại, hoặc còn hàng thay thế bên dưới thì cột cao hơn màn hình: dính sẽ che mất nút mua, nên để trôi */}
          <div className={cn("stack-face max-md:rounded-none", isShort && "md:[@media(min-height:720px)]:sticky md:[@media(min-height:720px)]:top-18")}>
            <BuyBox product={product} initialOffers={offers} hotline={store.hotline} />
            {isSoldOut && alternatives}
            <DeliveryInfo store={store} pickup={pickup} warrantyMonths={product.warrantyMonths} />
          </div>
        </aside>
        {/* Cột trái là một mặt: ảnh ở trên, các phần này nối liền ngay dưới */}
        <div className="flex min-w-0 flex-col divide-y self-start bg-card max-md:order-4 md:overflow-clip md:rounded-b-lg md:border-t">
          {product.bundleItems.length > 0 && <BundleContents product={product} />}
          {product.specs.length > 0 && <Specs specs={product.specs} />}
          {product.documents.length > 0 && <Documents documents={product.documents} />}
          {product.descriptionHtml && (
            <section className="px-4 py-4">
              <SectionHead title="Mô tả" />
              {/* Backend đã lọc mã độc trước khi lưu, xem HtmlCleaner */}
              {/* Tiêu đề trong bài là cấp dưới của "Mô tả": chữ thường và nhỏ hơn, để không đọc thành ba mục ngang hàng */}
              <div className="rich-text [&_h2]:font-sans [&_h2]:text-[15px]" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
            </section>
          )}
          <RelatedProducts slug={slug} type="ACCESSORY" title="Phụ kiện đi kèm" />
          {!isSoldOut && alternatives}
          <ProductQuestions slug={slug} initial={questions} canAsk={product.status === "ACTIVE"} />
          {group && <SimilarProducts category={group.slug} name={group.name} exclude={product.id} />}
        </div>
      </div>
      {root && <BestInGroup category={root.slug} name={root.name} exclude={product.id} above={group?.slug} />}
      <JsonLd data={productJsonLd(product, offers)} />
    </>
  );
}

function Facts({ product }: { product: ProductDetail }) {
  return (
    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[13px] text-muted-foreground">
      {product.ratingCount > 0 && (
        // Chỉ có điểm, không ghi "2.733 đánh giá": web chưa có phần đánh giá, ghi số lượt là mời khách đi tìm thứ không có
        <span className="inline-flex items-center gap-1">
          <span className="sr-only">Điểm </span>
          <b className="text-foreground">{formatRating(product.ratingAvg)}</b>
          <Star size={13} className="fill-star text-star" aria-hidden="true" />
          <span className="sr-only">trên 5 sao</span>
        </span>
      )}
      {product.soldCount > 0 && <span>Đã bán {formatCompact(product.soldCount)}</span>}
      {product.tags.map((tag) => (
        <Link key={tag.slug} href={`/tim-kiem?tag=${tag.slug}`} className="rounded-sm bg-primary-soft px-1.5 py-0.5 text-primary-dark hover:underline">
          {tag.name}
        </Link>
      ))}
      {product.brand && <span>Hãng {product.brand.name}</span>}
      <WishlistText productId={product.id} name={product.name} />
    </p>
  );
}
