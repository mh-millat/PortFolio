import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  process.env.DATABASE_URL && process.env.DATABASE_URL !== "mongodb+srv://..."
    ? globalForPrisma.prisma ?? new PrismaClient()
    : undefined;

if (prisma && process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
