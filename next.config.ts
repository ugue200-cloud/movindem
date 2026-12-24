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
        source: "/demenagement/versailles",
        destination: "/demenagement/78/versailles",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;