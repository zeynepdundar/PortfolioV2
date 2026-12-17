import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVIF first (about a fifth smaller than WebP), WebP for browsers without it.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
