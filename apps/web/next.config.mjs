import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL("../..", import.meta.url)) },
  reactStrictMode: true,
  trailingSlash: false,
  async redirects() {
    return [{"source":"/blog","destination":"/news","statusCode":301}, {"source":"/news/bikini-vs-brazilian-underwear-buying-notes","destination":"/resources/bikini-vs-brazilian-underwear","statusCode":301}, {"source": "/resources/private-label-underwear-manufacturer", "destination": "/manufacturers/private-label-underwear-manufacturer", "statusCode": 301}, {"source": "/resources/mens-underwear-manufacturer-private-label", "destination": "/manufacturers/mens-underwear-manufacturer", "statusCode": 301}, {"source": "/resources/120-pcs-moq-underwear-manufacturer", "destination": "/manufacturers/low-moq-underwear-manufacturer", "statusCode": 301}];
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
