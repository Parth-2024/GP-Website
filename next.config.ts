import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async redirects() {
    return [
      {
        source: "/services/web-development",
        destination: "/services/web-app-development",
        permanent: true,
      },
      {
        source: "/services/mobile-app-development",
        destination: "/services/web-app-development",
        permanent: true,
      },
      {
        source: "/services/ai-ml",
        destination: "/services/ai-agent-workflows",
        permanent: true,
      },
      {
        source: "/services/software-development",
        destination: "/services/cloud-custom-software",
        permanent: true,
      },
      {
        source: "/services/data-science-analytics",
        destination: "/services/business-automation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
