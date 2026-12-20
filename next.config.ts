import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (about a fifth smaller than WebP), WebP for browsers without it.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // BookSwap was renamed Alexandria: keep the old case-study address working.
    return [{ source: "/projects/bookswap", destination: "/projects/alexandria", permanent: true }];
  },
};

export default nextConfig;
