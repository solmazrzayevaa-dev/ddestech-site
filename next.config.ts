import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Birdən çox root layout var ((az) və ru): "/yoxdur", "/ru/yoxdur" kimi uyğunsuz URL-lər
  // üçün tək root layout yoxdur, ona görə global 404 (`src/app/global-not-found.tsx`).
  experimental: {
    globalNotFound: true,
  },
  partialPrefetching: true,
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
