import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Placeholder photos come from this host. Replace them with your own files in /public
    // (and delete this entry) before going live.
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
  experimental: {
    optimizePackageImports: ["gsap"],
  },
  // `next dev` runs on Turbopack, which needs a loader for .mp4 imports.
  turbopack: {
    rules: {
      "*.mp4": {
        loaders: ["./scripts/mp4-loader.cjs"],
        as: "*.js",
      },
    },
  },
  // `next build` uses webpack. Serve the imported file as a static asset URL.
  webpack: (config) => {
    config.module.rules.push({
      test: /\.mp4$/i,
      type: "asset/resource",
    });
    return config;
  },
};

export default nextConfig;
