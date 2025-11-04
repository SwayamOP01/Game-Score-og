import { PrismaClient, Prisma } from "@prisma/client";

// Keep a single PrismaClient instance across hot reloads
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma: PrismaClient = globalForPrisma.prisma ?? new PrismaClient({
  log: [
    { level: "query", emit: "event" },
    { level: "info", emit: "event" },
    { level: "warn", emit: "event" },
    { level: "error", emit: "event" },
  ],
});

// Optional detailed query timing in development
if (process.env.NODE_ENV !== "production") {
  type PrismaQueryEvent = { query: string; params: string; duration: number };
  (prisma as any).$on("query", (e: PrismaQueryEvent) => {
    console.log(`[prisma] ${e.query} params=${e.params} duration=${e.duration}ms`);
  });
}

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;