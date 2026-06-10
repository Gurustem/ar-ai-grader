import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Allow embedding in JigSpace iframes
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://*.jig.space https://jig.space;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
