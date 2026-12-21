import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (about a fifth smaller than WebP), WebP for browsers without it.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The book-swap case study has moved twice (book-trading-platform → bookswap → alexandria):
    // keep every old address Google indexed pointing at the current one.
    return ["/projects/book-trading-platform", "/projects/bookswap"].map((source) => ({
      source,
      destination: "/projects/alexandria",
      permanent: true,
    }));
  },
};

export default nextConfig;
