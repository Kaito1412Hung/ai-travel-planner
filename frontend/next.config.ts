import type { NextConfig } from "next";
import { BACKEND_URL } from "./src/lib/backend-url";

const nextConfig: NextConfig = {
  // Nút tròn của Next.js lúc chạy trên máy: để góc phải cho khỏi che thanh bên của admin
  devIndicators: { position: "bottom-right" },
  // Trình duyệt chỉ gọi /api/... cùng tên miền với web, Next.js chuyển tiếp sang backend.
  // Nhờ vậy cookie đăng nhập nằm đúng tên miền và không vướng CORS.
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` },
    ];
  },
  // Ảnh địa điểm lấy thẳng từ Unsplash và Wikimedia Commons. Chỉ mở đúng dạng địa chỉ này để người lạ không mượn web mình nén ảnh khác
  images: {
    // Giữ ảnh đã nén 31 ngày để không phải tải lại từ nguồn
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [
      ...["?w=1400&q=80", "?w=2400&q=80"].map((search) => ({
        protocol: "https" as const,
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/photo-*",
        search,
      })),
      ...[1280, 1920].map((width) => ({
        protocol: "https" as const,
        hostname: "thumb.wikimedia.org",
        port: "",
        pathname: `/wikipedia/commons/thumb/*/*/*/${width}px-*`,
        search: "",
      })),
    ],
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
