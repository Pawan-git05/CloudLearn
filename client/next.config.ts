import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cpus: 2,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
