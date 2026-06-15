import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  typedRoutes: false,

  async rewrites() {
    return [
      {
        source: '/api/hubs/:path*',
        destination: 'https://edc-devapi-ebdcd5ahc3g7h5bz.northcentralus-01.azurewebsites.net/hubs/v1/notifications/:path*',
      },
    ];
  },
};

export default nextConfig;
