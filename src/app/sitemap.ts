import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", ...SERVICES.map((s) => `/services/${s.slug}`), "/process", "/portfolio", "/about", "/contact", "/schedule-consultation", "/privacy-policy"];
  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
