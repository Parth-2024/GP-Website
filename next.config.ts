import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// While developing, Next.js only trusts "localhost". Without this, opening the site through this
// computer's network address shows the text but blocks the scripts, so no 3D and no animation.
const ownAddresses = Object.values(networkInterfaces())
  .flatMap((list) => list ?? [])
  .filter((address) => address.family === "IPv4" && !address.internal)
  .map((address) => address.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: ownAddresses,
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Addresses used by earlier versions of the site.
  async redirects() {
    const moved: Record<string, string> = {
      "web-development": "web-app-development",
      "mobile-app-development": "web-app-development",
      "ai-ml": "ai-agent-workflows",
      "software-development": "cloud-custom-software",
      "data-science-analytics": "business-automation",
    };
    return Object.entries(moved).map(([from, to]) => ({
      source: `/services/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
