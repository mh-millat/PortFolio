import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { isApiAdmin } from "@/lib/api-auth";

export async function POST(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { resource } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  let result;
  if (resource === "skills") result = await prisma.skill.create({ data: body });
  else if (resource === "experience") result = await prisma.experience.create({ data: body });
  else if (resource === "education") result = await prisma.education.create({ data: body });
  else if (resource === "settings") {
    const existing = await prisma.profile.findFirst();
    if (existing) result = await prisma.profile.update({ where: { id: existing.id }, data: body });
    else result = await prisma.profile.create({ data: { ...body, stats: body.stats || [] } });
  }
  else if (resource === "messages") result = await prisma.contactMessage.update({ where: { id: body.id }, data: { read: body.read } });
  else return NextResponse.json({ error: "Unknown resource" }, { status: 404 });

  revalidatePath("/");
  revalidateTag("portfolio", "default");
  return NextResponse.json({ result });
}

export async function PUT(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { resource } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body?.id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const { id } = body;
  const data = { ...body };
  delete data.id;
  delete data.createdAt;
  delete data.updatedAt;
  let result;
  if (resource === "skills") result = await prisma.skill.update({ where: { id }, data });
  else if (resource === "experience") result = await prisma.experience.update({ where: { id }, data });
  else if (resource === "education") result = await prisma.education.update({ where: { id }, data });
  else if (resource === "settings") result = await prisma.profile.update({ where: { id }, data });
  else return NextResponse.json({ error: "Unknown resource" }, { status: 404 });

  revalidatePath("/");
  revalidateTag("portfolio", "default");
  return NextResponse.json({ result });
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { resource } = await context.params;
  const body = await request.json().catch(() => null);
  if (!body?.id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  if (resource === "skills") await prisma.skill.delete({ where: { id: body.id } });
  else if (resource === "experience") await prisma.experience.delete({ where: { id: body.id } });
  else if (resource === "education") await prisma.education.delete({ where: { id: body.id } });
  else if (resource === "messages") await prisma.contactMessage.delete({ where: { id: body.id } });
  else return NextResponse.json({ error: "Unknown resource" }, { status: 404 });

  revalidatePath("/");
  revalidateTag("portfolio", "default");
  return NextResponse.json({ success: true });
}

export async function GET(_request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  if (!(await isApiAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!prisma) return NextResponse.json({ items: [] });
  const { resource } = await context.params;
  if (resource === "skills") return NextResponse.json({ items: await prisma.skill.findMany({ orderBy: { order: "asc" } }) });
  if (resource === "experience") return NextResponse.json({ items: await prisma.experience.findMany({ orderBy: { order: "asc" } }) });
  if (resource === "education") return NextResponse.json({ items: await prisma.education.findMany({ orderBy: { order: "asc" } }) });
  if (resource === "messages") return NextResponse.json({ items: await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }) });
  if (resource === "settings") return NextResponse.json({ item: await prisma.profile.findFirst() });
  return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
}
