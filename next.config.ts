import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // absolute path to project root to avoid workspace inference issues
    root: "C:/Users/himkn/OneDrive/Desktop/portfolio/braide-portfolio",
  },
};

export default nextConfig;
