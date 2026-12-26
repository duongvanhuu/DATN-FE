import type { ProductDetail, Variant, VariantOffer } from "@/lib/api-types";
import { SITE_URL } from "@/lib/site-url";

const absolute = (url: string) => (url.startsWith("/") ? SITE_URL + url : url);

/**
 * Dữ liệu cho Google hiện giá và tình trạng hàng ngay ở kết quả tìm kiếm. Không khai điểm đánh giá: web chưa có phần đánh giá, mà Google
 * chỉ nhận điểm khi trang có đánh giá thật để đọc. Nhiều loại thì gom vào một ProductGroup.
 */
export function productJsonLd(product: ProductDetail, offers: VariantOffer[]) {
  const url = `${SITE_URL}/san-pham/${product.slug}`;
  const images = product.images.map((image) => absolute(image.url));

  const availability = (variant: Variant) => {
    if (product.status === "DISCONTINUED") return "Discontinued";
    return offers.find((offer) => offer.variantId === variant.id)?.isSellable ? "InStock" : "OutOfStock";
  };
  const sellable = (variant: Variant) => ({
    sku: variant.sku,
    ...(variant.mpn && { mpn: variant.mpn }),
    offers: {
      "@type": "Offer",
      url: product.variants.length > 1 ? `${url}?sku=${encodeURIComponent(variant.sku)}` : url,
      price: variant.price,
      priceCurrency: "VND",
      availability: `https://schema.org/${availability(variant)}`,
      itemCondition: "https://schema.org/NewCondition",
    },
  });

  const common = {
    name: product.name,
    url,
    image: images,
    ...(product.shortDescription && { description: product.shortDescription }),
    ...(product.brand && { brand: { "@type": "Brand", name: product.brand.name } }),
  };

  const [first] = product.variants;
  if (first && product.variants.length === 1) return { "@type": "Product", ...common, ...sellable(first) };
  return {
    "@type": "ProductGroup",
    ...common,
    productGroupID: String(product.id),
    hasVariant: product.variants.map((variant) => ({
      "@type": "Product",
      name: `${product.name} - ${variant.name ?? variant.sku}`,
      image: images[0],
      ...sellable(variant),
    })),
  };
}
