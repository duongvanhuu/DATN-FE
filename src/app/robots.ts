import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site-url";

/** Trang tìm kiếm, giỏ hàng không chặn ở đây: chúng có thẻ `noindex`, chặn thì Google không đọc được thẻ đó. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
