import type { NextConfig } from "next";
import { BACKEND_URL } from "./src/lib/backend-url";

const nextConfig: NextConfig = {
  // Trình duyệt chỉ gọi /api/... cùng tên miền với web, Next.js chuyển tiếp sang backend.
  // Nhờ vậy cookie đăng nhập nằm đúng tên miền và không vướng CORS.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
