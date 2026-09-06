import jwt, { type SignOptions } from "jsonwebtoken";
import bcrypt from "bcryptjs";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";

const ACCESS_TTL = (process.env.JWT_ACCESS_EXPIRES_IN ?? "24h") as SignOptions["expiresIn"];
const REFRESH_TTL = (process.env.JWT_REFRESH_EXPIRES_IN ?? "7d") as SignOptions["expiresIn"];

interface TokenPayload {
  sub: string;
  type: "access" | "refresh";
}

export function hashPassword(plain: string): Promise<string> {
  const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
  return bcrypt.hash(plain, rounds);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signAccessToken(userId: string): string {
  return jwt.sign({ sub: userId, type: "access" } satisfies TokenPayload, JWT_SECRET, {
    expiresIn: ACCESS_TTL,
  });
}

export function signRefreshToken(userId: string): string {
  return jwt.sign({ sub: userId, type: "refresh" } satisfies TokenPayload, JWT_SECRET, {
    expiresIn: REFRESH_TTL,
  });
}

export function verifyToken(token: string, type: "access" | "refresh"): string | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as TokenPayload;
    return payload.type === type ? payload.sub : null;
  } catch {
    return null;
  }
}

export function generateResetToken(): string {
  return require("node:crypto").randomBytes(32).toString("hex");
}