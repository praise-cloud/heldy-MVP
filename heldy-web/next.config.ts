import type { NextConfig } from "next";

const backendUrl = process.env.API_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  // Turbopack root detection climbs to C:\Users\georg (stray package-lock.json there)
  // if left unset — pin it to this project. See the build warning.
  turbopack: {
    root: process.cwd(),
  },
  // Proxy /api/* to the Heldy backend during development and preview.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;