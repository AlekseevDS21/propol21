import type { NextConfig } from "next";

const isStaticExport = process.env.EXPORT_STATIC === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        basePath: basePath,
        images: {
          unoptimized: true,
        },
      }
    : {
        outputFileTracingIncludes: {
          "/**": ["./prisma/dev.db"],
        },
        images: {
          remotePatterns: [
            {
              protocol: "https",
              hostname: "images.unsplash.com",
              pathname: "/**",
            },
            {
              protocol: "https",
              hostname: "unsplash.com",
              pathname: "/**",
            },
          ],
        },
      }),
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
