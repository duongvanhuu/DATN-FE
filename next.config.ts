import type { NextConfig } from "next";

import { BACKEND_URL } from "./src/lib/backend-url";

/**
 * Bot trong danh sách này nhận trang đã dựng xong, có tiêu đề trong <head> và mã 404 thật.
 * Khai ở đây là thay cả danh sách của Next, nên phải chép lại bản gốc rồi thêm Googlebot, Cốc Cốc, Zalo ở cuối.
 */
const HTML_LIMITED_BOTS =
  /[\w-]-Google|Google-[\w-]|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|Googlebot|coccocbot|Zalo/i;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  htmlLimitedBots: HTML_LIMITED_BOTS,
  images: {
    // Ảnh admin tải lên nằm ở Cloudinary, ảnh mẫu nằm trong public/mau
    remotePatterns: [new URL("https://res.cloudinary.com/**")],
  },
  experimental: {
    // Gắn ảnh hàng loạt gửi tới 60MB một lần, mặc định Next cắt ở 10MB.
    proxyClientMaxBodySize: "61mb",
    // Backend đẩy 50 ảnh lên Cloudinary có thể lâu hơn 30 giây mặc định.
    proxyTimeout: 120_000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Trình duyệt chỉ thấy một tên miền, nên cookie đăng nhập đi kèm được và không cần CORS.
  async rewrites() {
    return [{ source: "/api/v1/:path*", destination: `${BACKEND_URL}/:path*` }];
  },
};

export default nextConfig;
