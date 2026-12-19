import type { MetadataRoute } from "next";
import { getProjects, getSeoSettings } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://port-folio-mu-drab.vercel.app";
  let projects: Awaited<ReturnType<typeof getProjects>> = [];
  let seo: Awaited<ReturnType<typeof getSeoSettings>> = null;

  try {
    [projects, seo] = await Promise.all([getProjects(), getSeoSettings()]);
  } catch (error) {
    console.error("Unable to load sitemap data; returning the homepage only.", error);
  }

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: seo?.sitemapPriority ?? 1,
    },
    ...projects
      .filter((project) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(project.slug.trim()))
      .map((project) => ({
        url: new URL(`/projects/${project.slug.trim()}`, baseUrl).toString(),
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
