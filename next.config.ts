import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* Product images can be added from the admin desk by URL (Cloudinary,
     Supabase Storage, any CDN) — allow all secure https hosts. */
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
