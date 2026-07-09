import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d91ztqmtx7u1k.cloudfront.net",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.finolexpipes.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
