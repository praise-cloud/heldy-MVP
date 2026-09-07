import { randomUUID } from "node:crypto";
import request from "supertest";
import { beforeAll, it } from "vitest";
import { app } from "../app";
import { prisma } from "../lib/prisma";
import { hashPassword, signAccessToken } from "../lib/auth";

export { app, request };

/** True when a Postgres instance is reachable; DB suites skip otherwise. */
export async function dbAvailable(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

/**
 * DB-gated test factory. `beforeAll` probes connectivity at run time;
 * tests skip explicitly via `ctx.skip()` when no database is reachable
 * (vitest's describe.skipIf cannot consume async conditions).
 */
export function makeDbIt(): (name: string, fn: () => Promise<void>) => void {
  let available = false;
  beforeAll(async () => {
    available = await dbAvailable();
  });
  return (name, fn) => {
    it(name, async (ctx) => {
      if (!available) return ctx.skip();
      await fn();
    });
  };
}

export function uniqueEmail(prefix = "test"): string {
  return `${prefix}-${randomUUID().slice(0, 8)}@tests.heldy`;
}

export interface TestUser {
  id: string;
  email: string;
  password: string;
}

export async function createTestUser(overrides: Partial<{ email: string; password: string }> = {}): Promise<TestUser> {
  const password = overrides.password ?? "TestPass123";
  const user = await prisma.user.create({
    data: {
      email: overrides.email ?? uniqueEmail(),
      passwordHash: await hashPassword(password),
      firstName: "Test",
      lastName: "User",
      phone: "+2348000000000",
    },
  });
  return { id: user.id, email: user.email, password };
}

export function authHeader(userId: string): { Authorization: string } {
  return { Authorization: `Bearer ${signAccessToken(userId)}` };
}