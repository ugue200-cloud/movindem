import type { MetadataRoute } from "next";
import { SITE_URL, NATIONAL_ROUTES, PRIORITY_CITIES } from "../lib/seo-data";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/demenagement-paris-ile-de-france",
    "/pianos",
    "/bourse",
    ...NATIONAL_ROUTES.map((r) => `/trajet/${r}`),
    ...PRIORITY_CITIES.map((c) => `/demenagement/${c.dept}/${c.city}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
