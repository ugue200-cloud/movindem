import type { MetadataRoute } from "next";
import { SITE_URL, CORE_SERVICES, TRAJETS, VILLES, villeHref } from "../lib/seo-data";
import { CONSEILS } from "../lib/conseils";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/demenagement-paris-ile-de-france",
    "/demenagement",
    ...CORE_SERVICES.map((s) => s.href),
    "/bourse",
    "/conseils",
    ...CONSEILS.map((c) => c.href),
    ...TRAJETS.map((t) => `/trajet/${t.slug}`),
    ...VILLES.map(villeHref),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
