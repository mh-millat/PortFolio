import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { isApiAdmin } from "@/lib/api-auth";
import { z } from "zod";

const projectSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  liveUrl: z.string().default("#"),
  githubUrl: z.string().default("#"),
  imageUrl: z.string().optional(),
  featured: z.boolean().default(true),
  published: z.boolean().default(true),
  order: z.coerce.number().default(0),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  keywords: z.array(z.string()).default([]),
  canonicalUrl: z.string().optional(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  twitterTitle: z.string().optional(),
  twitterDescription: z.string().optional(),
  twitterImage: z.string().optional(),
  jsonLd: z.any().optional(),
  sitemapInclude: z.boolean().default(true),
  sitemapPriority: z.coerce.number().min(0).max(1).default(0.8),
});

function refresh(projectSlug?: string) {
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidateTag("portfolio", "default");
  if (projectSlug) revalidatePath(`/projects/${projectSlug}`);
}

export async function GET() {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ projects: [] });
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ projects });
}

export async function POST(request: NextRequest) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const parsed = projectSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid project data" }, { status: 400 });
  const { id: _id, ...data } = parsed.data;
  void _id;
  const project = await prisma.project.create({ data });
  refresh(project.slug);
  return NextResponse.json({ project });
}

export async function PUT(request: NextRequest) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const parsed = projectSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !parsed.data.id) return NextResponse.json({ error: "Invalid project data" }, { status: 400 });
  const { id, ...data } = parsed.data;
  const project = await prisma.project.update({ where: { id }, data });
  refresh(project.slug);
  return NextResponse.json({ project });
}

export async function DELETE(request: NextRequest) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const body = await request.json().catch(() => null) as { id?: string; slug?: string } | null;
  if (!body?.id) return NextResponse.json({ error: "Project ID required" }, { status: 400 });
  await prisma.project.delete({ where: { id: body.id } });
  refresh(body.slug);
  return NextResponse.json({ success: true });
}
