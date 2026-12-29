import type { NextConfig } from "next";

// Adresses que les formulaires ont le droit de contacter : voir lib/envoi.ts.
const DOSSIERS = new URL(process.env.NEXT_PUBLIC_DOSSIERS_URL || "https://pro.movindem.fr/api/demandes").origin;
const DEV = process.env.NODE_ENV === "development";

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${DEV ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  `connect-src 'self' https://formsubmit.co https://formspree.io ${DOSSIERS}${DEV ? " ws:" : ""}`,
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: CSP },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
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
      // Copie technique de Vercel : tout le monde, Google compris, va sur la vraie adresse.
      {
        source: "/:path*",
        has: [{ type: "host", value: "movindem\\.vercel\\.app" }],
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