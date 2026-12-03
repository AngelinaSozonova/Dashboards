import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/InfoBase/:path*",
        destination: "http://91.225.76.55:8082/dashboard/:path*",
      },
    ];
  },
};

export default nextConfig;
