/** Dữ liệu có cấu trúc cho Google. Đổi "<" để tên sản phẩm có chữ </script> không thoát ra ngoài được. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}
