import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { isApiAdmin } from "@/lib/api-auth";
import { z } from "zod";

const seoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  canonicalUrl: z.string().optional(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  twitterTitle: z.string().optional(),
  twitterDescription: z.string().optional(),
  twitterImage: z.string().optional(),
  robotsIndex: z.boolean().optional(),
  robotsFollow: z.boolean().optional(),
  sitemapInclude: z.boolean().optional(),
  sitemapPriority: z.number().min(0).max(1).optional(),
  personJsonLd: z.record(z.string(), z.unknown()).optional(),
  customJsonLd: z.unknown().optional(),
  googleVerification: z.string().optional(),
  bingVerification: z.string().optional(),
});

export async function GET() {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ seo: null });
  const seo = await prisma.seoSetting.findUnique({ where: { key: "global" } });
  return NextResponse.json({ seo });
}

export async function PUT(request: NextRequest) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const parsed = seoSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid SEO data" }, { status: 400 });
  const data = {
    ...parsed.data,
    personJsonLd: parsed.data.personJsonLd === undefined
      ? undefined
      : JSON.parse(JSON.stringify(parsed.data.personJsonLd)),
    customJsonLd: parsed.data.customJsonLd === undefined
      ? undefined
      : JSON.parse(JSON.stringify(parsed.data.customJsonLd)),
  };
  const seo = await prisma.seoSetting.upsert({
    where: { key: "global" },
    update: data,
    create: { key: "global", ...data },
  });
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidateTag("portfolio", "default");
  return NextResponse.json({ seo });
}
