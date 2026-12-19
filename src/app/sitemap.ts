import type { MetadataRoute } from "next";
import { getProjects, getSeoSettings } from "@/lib/portfolio-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://port-folio-mu-drab.vercel.app").replace(/\/+$/, "");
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
    ...projects.map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
