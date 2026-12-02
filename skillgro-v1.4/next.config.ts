import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Serve images as-is: Vercel's image optimization quota is exhausted and
  // /_next/image returns 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
