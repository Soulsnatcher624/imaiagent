import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // WordPress Media (timesofviral)
      {
        protocol: "https",
        hostname: "timesofviral.com",
      },
      {
        protocol: "https",
        hostname: "www.timesofviral.com",
      },

      // WordPress / Gravatar Avatars
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
      },
      {
        protocol: "https",
        hostname: "0.gravatar.com",
      },
    ],
  },
};

export default nextConfig;
