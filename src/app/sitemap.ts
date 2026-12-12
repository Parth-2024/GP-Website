import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.seo.siteUrl.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/portfolio",
    "/process",
    "/contact",
    "/schedule-consultation",
    "/privacy-policy",
  ];

  const serviceRoutes = SERVICES.map((service) => `/services/${service.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.75,
  }));
}
