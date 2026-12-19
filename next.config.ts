import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /m holds media files fetched by the social scheduler: reachable by link, kept out of search engines
  async headers() {
    return [{ source: "/m/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
