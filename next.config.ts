import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // GarageST's own renders are served from its product site.
    remotePatterns: [new URL("https://garagest.tvastriinnovations.com/img/**")],
  },
};

export default nextConfig;
