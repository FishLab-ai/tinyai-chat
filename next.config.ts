import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: { ignoreBuildErrors: false },
  reactStrictMode: true,
  allowedDevOrigins: ['21.0.7.236'],
};

export default nextConfig;