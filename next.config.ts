import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  trailingSlash: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/visuals/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Keep one canonical hostname; otherwise the same page serves on both
        // www and apex domains even though metadata points to the apex domain.
        source: "/:path*",
        has: [{ type: "host", value: "www.mavvix.com" }],
        destination: "https://mavvix.com/:path*",
        permanent: true,
      },
      {
        source: "/",
        destination: "/ar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
