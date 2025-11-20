import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "timesofviral.com",        // <-- add this
      "www.timesofviral.com",    // <-- also safe
      "secure.gravatar.com",     // WP avatar support
      "0.gravatar.com"
    ],
  },
};

export default nextConfig;
