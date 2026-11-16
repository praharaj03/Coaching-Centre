import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Browser checks use their own output directory alongside an existing dev server.
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default nextConfig;
