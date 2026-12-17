import { prisma } from "@/lib/db";
import { education, experiences, profile, projects, skillGroups } from "@/data/seed";
import { cacheLife, cacheTag } from "next/cache";

export async function getProjects() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return projects;
  try {
    const rows = await prisma.project.findMany({ where: { published: true }, orderBy: { order: "asc" } });
    return rows.length ? rows : projects;
  } catch {
    return projects;
  }
}

export async function getAllProjects() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("hours");
  if (!prisma) return projects;
  try {
    const rows = await prisma.project.findMany({ orderBy: { order: "asc" } });
    return rows.length ? rows : projects;
  } catch {
    return projects;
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
