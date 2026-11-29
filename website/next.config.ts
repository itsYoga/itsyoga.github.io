import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // A stray lockfile higher up (~/package-lock.json) would otherwise be taken as the root.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
