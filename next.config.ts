import type { NextConfig } from "next";

import { BACKEND_URL } from "./src/lib/backend-url";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
