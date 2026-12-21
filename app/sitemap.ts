import type { MetadataRoute } from "next";
import { VILLES_IDF } from "./data/villes-idf";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: "https://movindem.fr/",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://movindem.fr/demenagement-paris-ile-de-france",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://movindem.fr/bourse",
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const cityRoutes: MetadataRoute.Sitemap = VILLES_IDF.map((ville) => ({
    url: `https://movindem.fr/demenagement/${ville.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...cityRoutes];
}