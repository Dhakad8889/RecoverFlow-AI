// Single shared Prisma client — import this everywhere instead of `new PrismaClient()`.
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
