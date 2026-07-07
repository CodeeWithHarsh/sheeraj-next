import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  distDir: "dist",
  // Default bottom-left collides with the site's own back-to-top button.
  devIndicators: {
    position: "bottom-right",
  },
  // Pin the workspace root — a stray lockfile in $HOME otherwise confuses inference.
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    // Filesystem cache panics on some pages (hospitality) in v16.2.x — disable for dev.
    turbopackFileSystemCacheForDev: false,
  },
  images: {
    // Default TTL (4h) makes the server re-decode every gallery image variant
    // several times a day, which OOMs the 512 MB Render instance. Site imagery
    // rarely changes; when it does, either rename the file or use a static
    // import (content-hashed URL) as site.ts already recommends.
    minimumCacheTTL: 2678400, // 31 days
  },
};

export default nextConfig;
