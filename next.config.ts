import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "ui-avatars.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "assets.mixkit.co" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  /* config options here */
};

export default nextConfig;
