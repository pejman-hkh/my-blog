import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    domains: ['api.peji.ir'],
  },
};

export default nextConfig;
