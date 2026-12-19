import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Include narrow cards and tablet columns. No photograph exceeds 1920px.
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1280, 1600, 1920],
  },
  cacheComponents: false,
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
