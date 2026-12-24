import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "**.run.app",
    "**.google.com",
    "127.0.0.1",
    "ais-dev-eng7uhplh5mmkrglt5b5td-654635596273.asia-southeast1.run.app",
    "ais-pre-eng7uhplh5mmkrglt5b5td-654635596273.asia-southeast1.run.app",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
