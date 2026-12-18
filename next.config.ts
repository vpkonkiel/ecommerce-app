import type { NextConfig } from "next";

module.exports = {
  images: {
    remotePatterns: [new URL('https://ecommerce-app-client-bucket.s3.us-east-2.amazonaws.com/**')],
  },
}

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
};

export default nextConfig;
