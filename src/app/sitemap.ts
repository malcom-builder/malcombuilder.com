import type { MetadataRoute } from "next";
import { projects } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://malcombuilder.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/es`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/es/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/en/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/es/brief`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/en/brief`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/es/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/en/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = ["es", "en"].flatMap((locale) =>
    projects.map((p) => ({
      url: `${baseUrl}/${locale}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }))
  );

  return [...staticRoutes, ...projectRoutes];
}
