import { PrismaClient } from "@prisma/client";
import { education, experiences, profile, projects, skillGroups } from "../src/data/seed";

const prisma = new PrismaClient();

async function main() {
  const existingProfile = await prisma.profile.findFirst();
  if (existingProfile) {
    await prisma.profile.update({ where: { id: existingProfile.id }, data: { ...profile, stats: profile.stats } });
  } else {
    await prisma.profile.create({ data: { ...profile, stats: profile.stats } });
  }

  for (const [index, project] of projects.entries()) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: { ...project, published: true, featured: true, order: index, sitemapInclude: true, sitemapPriority: 0.8 },
      create: { ...project, published: true, featured: true, order: index, sitemapInclude: true, sitemapPriority: 0.8 },
    });
  }

  let skillOrder = 0;
  for (const group of skillGroups) {
    for (const skill of group.skills) {
      const existing = await prisma.skill.findFirst({ where: { name: skill, category: group.category } });
      if (existing) {
        await prisma.skill.update({ where: { id: existing.id }, data: { name: skill, category: group.category, order: skillOrder++, published: true } });
      } else {
        await prisma.skill.create({ data: { name: skill, category: group.category, order: skillOrder++, published: true } });
      }
    }
  }

  for (const [index, experience] of experiences.entries()) {
    const existing = await prisma.experience.findFirst({ where: { role: experience.role } });
    const data = { ...experience, order: index, published: true };
    if (existing) {
      await prisma.experience.update({ where: { id: existing.id }, data });
    } else {
      await prisma.experience.create({ data });
    }
  }

  for (const [index, item] of education.entries()) {
    const existing = await prisma.education.findFirst({ where: { title: item.title } });
    const data = { ...item, order: index, published: true };
    if (existing) {
      await prisma.education.update({ where: { id: existing.id }, data });
    } else {
      await prisma.education.create({ data });
    }
  }

  await prisma.seoSetting.upsert({
    where: { key: "global" },
    update: {},
    create: {
      key: "global",
      title: "Millat Sarker Himel | Full-Stack MERN Developer",
      description: "Millat Sarker Himel is a Full-Stack and MERN Stack Developer building fast, accessible web applications.",
      keywords: ["Millat Sarker Himel", "MERN Stack Developer", "Full-Stack Developer", "Next.js", "React", "Bangladesh"],
      canonicalUrl: "/",
      robotsIndex: true,
      robotsFollow: true,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
