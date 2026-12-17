import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Ship the share-image fonts with the serverless function in case it regenerates.
  outputFileTracingIncludes: {
    "/opengraph-image": [
      "./node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff",
      "./node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff",
      "./node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff",
      "./node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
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
