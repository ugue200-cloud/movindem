import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.movindem.fr" }],
        destination: "https://movindem.fr/:path*",
        permanent: true,
      },
      { source: "/services/piano", destination: "/pianos", permanent: true },
      { source: "/pro", destination: "/", permanent: false },
      {
        source: "/demenagement/versailles",
        destination: "/demenagement/78/versailles",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;