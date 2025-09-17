import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    domains: ['www.peji.ir'],
  },
};

export default nextConfig;
