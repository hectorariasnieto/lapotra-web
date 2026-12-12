import type { NextConfig } from "next";

const strapiUrl = process.env.STRAPI_URL;

if (!strapiUrl) {
  throw new Error("Missing STRAPI_URL environment variable");
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  images: {
    remotePatterns: [new URL("/uploads/**", strapiUrl)],
    dangerouslyAllowLocalIP: process.env.STRAPI_ALLOW_LOCAL_IMAGES === "true",
    maximumRedirects: 0,
  },
};

export default nextConfig;
