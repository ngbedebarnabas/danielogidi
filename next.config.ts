import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // The Flyers page was merged into Itinerary.
  async redirects() {
    return [
      { source: "/flyers", destination: "/itinerary", permanent: true },
      // The Teachings page was renamed Free Resources.
      { source: "/teachings", destination: "/resources", permanent: true },
    ];
  },
  // Playlist thumbnails on the Free Resources page come from YouTube.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
