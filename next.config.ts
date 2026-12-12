import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Nécessaire pour l'image Docker de prod (build multi-étapes copiant .next/standalone +
  // .next/static), voir Dockerfile.
  output: "standalone",
  images: {
    remotePatterns: [{ hostname: "images.unsplash.com" }],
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
