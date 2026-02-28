import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static generation for better performance on Cloudflare
  poweredByHeader: false,
  
  // Image optimization
  images: {
    unoptimized: true, // Cloudflare Pages doesn't support image optimization
  },

  // Runtime configuration for Cloudflare
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [
        ...config.externals,
        "better-sqlite3", // SQLite C bindings not available in Cloudflare
      ];
    }
    return config;
  },

  // Configure for Cloudflare Pages
  output: "standalone",

  // Environment variables for build
  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || "http://localhost:3000",
  },

  // Headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
