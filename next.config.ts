import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // a fixed "now" baked into server and client alike, so the hero picks the same
    // main event on both sides of hydration before the live clock takes over
    BUILD_TIME: String(Date.now()),
  },
  async redirects() {
    return [
      // a short link to share: it lands on the song-of-the-week poll (id="votar" in components/JoyaOculta.tsx)
      { source: "/votar", destination: "/#votar", permanent: false },
    ];
  },
};

export default nextConfig;
