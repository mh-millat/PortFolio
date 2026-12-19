import { prisma } from "@/lib/db";
import { education, experiences, profile, projects, skillGroups } from "@/data/seed";
import { cacheLife, cacheTag } from "next/cache";

type ProjectImageSource = {
  slug: string;
  imageUrl?: string | null;
  ogImage?: string | null;
  twitterImage?: string | null;
};

function isValidProjectImageUrl(value: string | null | undefined): value is string {
  if (!value?.trim()) return false;
  const imageUrl = value.trim();
  if (imageUrl.startsWith("/") && !imageUrl.startsWith("//")) return true;

  try {
    const url = new URL(imageUrl);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function withProjectImage<T extends ProjectImageSource>(project: T) {
  const imageUrl = [project.imageUrl, project.ogImage, project.twitterImage]
    .find(isValidProjectImageUrl)
    ?.trim() || (project.slug === "proposai" ? "/images/projects/proposai-og.png" : "");

  return { ...project, imageUrl };
}

export async function getProjects() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return projects.map(withProjectImage);
  try {
    const rows = await prisma.project.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.length ? rows.map(withProjectImage) : projects.map(withProjectImage);
  } catch {
    return projects.map(withProjectImage);
  }
}

export async function getAllProjects() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return projects.map(withProjectImage);
  try {
    const rows = await prisma.project.findMany({ orderBy: { order: "asc" } });
    return rows.length ? rows.map(withProjectImage) : projects.map(withProjectImage);
  } catch {
    return projects.map(withProjectImage);
  }
}

export async function getProfile() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return profile;
  try {
    const row = await prisma.profile.findFirst();
    return row ? { ...profile, ...row, stats: (row.stats as typeof profile.stats) || profile.stats } : profile;
  } catch {
    return profile;
  }
}

export async function getSkillGroups() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return skillGroups;
  try {
    const rows = await prisma.skill.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    if (!rows.length) return skillGroups;
    return [...new Set(rows.map((row) => row.category))].map((category) => ({
      category,
      skills: rows.filter((row) => row.category === category).map((row) => row.name),
    }));
  } catch {
    return skillGroups;
  }
}

export async function getExperiences() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return experiences;
  try {
    const rows = await prisma.experience.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.length ? rows.map((row) => ({ ...row, highlights: row.highlights ?? [] })) : experiences;
  } catch {
    return experiences;
  }
}

export async function getEducation() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return education;
  try {
    const rows = await prisma.education.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.length ? rows : education;
  } catch {
    return education;
  }
}

export async function getSeoSettings() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return null;
  try {
    return await prisma.seoSetting.findUnique({ where: { key: "global" } });
  } catch {
    return null;
  }
}
