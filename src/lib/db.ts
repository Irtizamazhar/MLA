import { PrismaClient } from "@prisma/client";

/**
 * One Prisma client for the process.
 *
 * Next reloads modules on every edit in development, and a fresh client per
 * reload exhausts the connection pool within a few saves, so the instance is
 * parked on globalThis and reused.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
