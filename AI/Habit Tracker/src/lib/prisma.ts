// -----------------------------------------------------------------------------
// PRISMA CLIENT SINGLETON
// -----------------------------------------------------------------------------
// Why this file exists:
// In development, Next.js "hot reloads" (restarts) the server frequently.
// If we just said `const prisma = new PrismaClient()`, every restart would
// open a NEW connection to the database without closing the old one.
// Eventually, we'd run out of connections and the app would crash.
//
// What it does:
// It attaches the Prisma Client to the global `globalThis` object.
// When the file reloads, it checks "Is there already a client on globalThis?"
// If yes, use that one. If no, make a new one.
// -----------------------------------------------------------------------------

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
