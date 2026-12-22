import type { MetadataRoute } from "next";
import { SITE_URL, CORE_SERVICES, NATIONAL_ROUTES, PRIORITY_CITIES } from "../lib/seo-data";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/demenagement-paris-ile-de-france", "/pro"].map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.9 }));
  const serviceRoutes = CORE_SERVICES.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.85 }));
  const routePages = NATIONAL_ROUTES.map((r) => ({ url: `${SITE_URL}/trajet/${r}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 }));
  const cityPages = PRIORITY_CITIES.map((c) => ({ url: `${SITE_URL}/demenagement/${c.dept}/${c.city}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 }));
  return [...staticRoutes, ...serviceRoutes, ...routePages, ...cityPages];
}
