import type { NextConfig } from "next";

/**
 * Cấu hình xuất trang tĩnh (static export) cho Cloudflare Pages / Netlify.
 * - output: 'export'  -> `next build` tạo thư mục `out/` chỉ gồm HTML/CSS/JS.
 * - images.unoptimized -> không cần server tối ưu ảnh (ảnh đã là WebP sẵn trong /public/images).
 * - trailingSlash -> mỗi trang xuất ra `ten-trang/index.html`, URL dạng `/ten-trang/`
 *   tương thích tốt với mọi static host.
 * Lưu ý: cacheComponents và partialPrefetching KHÔNG hỗ trợ static export nên đã tắt.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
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
