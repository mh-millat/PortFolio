import type { MetadataRoute } from "next";
import { getProjects, getSeoSettings } from "@/lib/portfolio-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, seo] = await Promise.all([getProjects(), getSeoSettings()]);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://millat-portfolio.vercel.app";

  return [
    ...(seo?.sitemapInclude === false ? [] : [{
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: seo?.sitemapPriority ?? 1,
    }]),
    ...projects.filter((project) => ("sitemapInclude" in project ? project.sitemapInclude !== false : true)).map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
