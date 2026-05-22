import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";


const nextConfig: NextConfig = {
  output: "standalone",

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
