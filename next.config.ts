import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Placeholder stills are served from picsum.photos. Swap these for your own
    // frames in /public (or your CDN) and remove this pattern.
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
    qualities: [75, 90],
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
