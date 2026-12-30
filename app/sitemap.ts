import type { MetadataRoute } from "next";
import { SITE_URL, CORE_SERVICES, TRAJETS, VILLES, villeHref } from "../lib/seo-data";
import { CONSEILS } from "../lib/conseils";
import { PAGES_CONSEILS } from "../lib/pages-conseils";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/demenagement-paris-ile-de-france",
    "/demenagement",
    ...CORE_SERVICES.map((s) => s.href),
    "/bourse",
    "/services-en-plus",
    "/qui-sommes-nous",
    "/questions-frequentes",
    "/conseils",
    ...CONSEILS.map((c) => c.href),
    ...Object.values(PAGES_CONSEILS).map((p) => p.href),
    ...TRAJETS.map((t) => `/trajet/${t.slug}`),
    ...VILLES.map(villeHref),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
