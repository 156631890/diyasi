import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL("../..", import.meta.url)) },
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    return [
      {"source": "/blog", "destination": "/news", "statusCode": 301},
      {"source": "/news/bikini-vs-brazilian-underwear-buying-notes", "destination": "/resources/bikini-vs-brazilian-underwear", "statusCode": 301},
      {"source": "/resources/private-label-underwear-manufacturer", "destination": "/manufacturers/private-label-underwear-manufacturer", "statusCode": 301},
      {"source": "/resources/mens-underwear-manufacturer-private-label", "destination": "/manufacturers/mens-underwear-manufacturer", "statusCode": 301},
      {"source": "/resources/120-pcs-moq-underwear-manufacturer", "destination": "/manufacturers/low-moq-underwear-manufacturer", "statusCode": 301},
      {"source": "/founder-academy", "destination": "/guides/starting-an-underwear-brand", "statusCode": 308},
      {"source": "/comparison-hub", "destination": "/guides/underwear-moq-explained", "statusCode": 308},
      {"source": "/validation-system", "destination": "/resources/underwear-manufacturer-for-startup-brands", "statusCode": 308}
    ];
  },
  async rewrites() {
    // Preserve known font files for cached CSS from earlier releases.
    return {
      beforeFiles: [
        { source: "/_next/static/immutable/media/manrope_normal_core-s.p.0uq4qfjk7681i.woff2", destination: "/fonts/manrope-normal-core.woff2" },
        { source: "/_next/static/immutable/media/cormorant_italic_core-s.p.2oag6ohac0otd.woff2", destination: "/fonts/cormorant-italic-core.woff2" },
        { source: "/_next/static/immutable/media/cormorant_normal_core-s.p.0k4m7wruljk-0.woff2", destination: "/fonts/cormorant-normal-core.woff2" },
        { source: "/_next/static/immutable/media/manrope_normal-s.p.34trq9lsq1_lv.woff2", destination: "/fonts/manrope-normal.woff2" },
        { source: "/_next/static/immutable/media/cormorant_italic-s.p.10-6a1iywcn21.woff2", destination: "/fonts/cormorant-italic.woff2" },
        { source: "/_next/static/immutable/media/cormorant_normal-s.p.2qe5ddu2s77lw.woff2", destination: "/fonts/cormorant-normal.woff2" },
        { source: "/_next/static/media/a343f882a40d2cc9-s.p.1sj6eobyi31rd.woff2", destination: "/fonts/a343f882a40d2cc9-s.p.1sj6eobyi31rd.woff2" },
      ]
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
        ],
      },
    ];
  },
  images: {
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 192, 256, 320, 384],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
