import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "media.defense.gov" },
      { protocol: "https", hostname: "www.aimpoint.com" },
      { protocol: "https", hostname: "www.eotechinc.com" },
      { protocol: "https", hostname: "www.cryeprecision.com" },
      { protocol: "https", hostname: "www.teamwendy.com" },
      { protocol: "https", hostname: "ops-core.com" },
      { protocol: "https", hostname: "www.fnherstal.com" },
      { protocol: "https", hostname: "www.sigsauer.com" },
      { protocol: "https", hostname: "images.pexels.com" },
      { protocol: "https", hostname: "sketchfab.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  transpilePackages: ["three"],
};

export default nextConfig;
