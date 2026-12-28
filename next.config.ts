import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30, // uploaded files with unique keys never change
    remotePatterns: [
      { protocol: "https", hostname: "devstacked-uploads-demo.s3.us-east-1.amazonaws.com" },
      { protocol: "https", hostname: "*.cloudfront.net" },
      { protocol: "https", hostname: "d1ifvmdpo8aswy.cloudfront.net"}
    ],
  },
};

export default nextConfig;
