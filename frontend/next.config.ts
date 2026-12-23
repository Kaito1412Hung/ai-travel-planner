import type { NextConfig } from "next";
import { BACKEND_URL } from "./src/lib/backend-url";

const nextConfig: NextConfig = {
  // Trình duyệt chỉ gọi /api/... cùng tên miền với web, Next.js chuyển tiếp sang backend.
  // Nhờ vậy cookie đăng nhập nằm đúng tên miền và không vướng CORS.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` },
    ];
  },
  // Ảnh địa điểm lấy thẳng từ Unsplash. Chỉ mở đúng dạng địa chỉ này để người lạ không mượn web mình nén ảnh khác
  images: {
    remotePatterns: ["?w=1400&q=80", "?w=2400&q=80"].map((search) => ({
      protocol: "https",
      hostname: "images.unsplash.com",
      port: "",
      pathname: "/photo-*",
      search,
    })),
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
