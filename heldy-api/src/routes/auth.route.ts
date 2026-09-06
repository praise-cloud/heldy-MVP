import { Router } from "express";
import { z } from "zod";
import { hashPassword, verifyPassword, signAccessToken, signRefreshToken, verifyToken, generateResetToken } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { toPublicUser } from "../lib/mappers";
import { sendPasswordResetEmail } from "../lib/email";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";
import { loginLimiter, signupLimiter, forgotPasswordLimiter } from "../middleware/rateLimit";

const router = Router();

const password = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(64)
  .regex(/[a-z]/, "Must include a lowercase letter")
  .regex(/[A-Z]/, "Must include an uppercase letter")
  .regex(/\d/, "Must include a number");

const phone = z.string().regex(/^\+[1-9]\d{6,14}$/, "Phone must be in international format, e.g. +2348012345678");

const signupSchema = z.object({
  email: z.string().email("Invalid email").max(255),
  password,
  first_name: z.string().trim().min(1, "First name is required").max(100).optional(),
  last_name: z.string().trim().min(1).max(100).optional(),
  phone: phone.optional(),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

const forgotSchema = z.object({ email: z.string().email("Invalid email") });

const resetSchema = z.object({
  token: z.string().min(32, "Invalid token"),
  password,
});

function authResponse(userId: string) {
  const token = signAccessToken(userId);
  const refresh_token = signRefreshToken(userId);
  return { token, refresh_token };
}

async function userOrThrow(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.accountStatus === "DELETED" || user.deletedAt) {
    throw new ApiError(401, "UNAUTHORIZED", "Account not found or deactivated");
  }
  return user;
}

router.post("/signup", signupLimiter, validate({ body: signupSchema }), async (req, res, next) => {
  try {
    const { email, password: plain, ...profile } = req.body;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new ApiError(409, "CONFLICT", "Email already registered");

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: await hashPassword(plain),
        firstName: profile.first_name,
        lastName: profile.last_name,
        phone: profile.phone,
      },
    });
    ok(res, { ...authResponse(user.id), user: toPublicUser(user) }, undefined, 201);
  } catch (err) {
    next(err);
  }
});

router.post("/login", loginLimiter, validate({ body: loginSchema }), async (req, res, next) => {
  try {
    const { email, password: plain } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.accountStatus === "DELETED" || user.deletedAt || !(await verifyPassword(plain, user.passwordHash))) {
      throw new ApiError(401, "UNAUTHORIZED", "Invalid email or password");
    }
    await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    ok(res, { ...authResponse(user.id), user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", requireAuth, (_req, res) => {
  // Client discards tokens; server-side revocation needs a denylist (Redis) — MVP keeps it client-side per contract.
  ok(res, null);
});

router.post("/forgot-password", forgotPasswordLimiter, validate({ body: forgotSchema }), async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = generateResetToken();
      await prisma.$transaction([
        prisma.passwordResetToken.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } }),
        prisma.passwordResetToken.create({
          data: { userId: user.id, token, expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
        }),
      ]);
      await sendPasswordResetEmail(user.email, token);
    }
    // Always succeed — never reveal whether the email exists.
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

router.post("/reset-password", validate({ body: resetSchema }), async (req, res, next) => {
  try {
    const { token, password: plain } = req.body;
    const reset = await prisma.passwordResetToken.findUnique({ where: { token } });
    if (!reset || reset.usedAt || reset.expiresAt < new Date()) {
      throw new ApiError(400, "INVALID_TOKEN", "Reset token is invalid or expired");
    }
    const user = await prisma.user.findUnique({ where: { id: reset.userId } });
    if (!user) throw new ApiError(400, "INVALID_TOKEN", "Reset token is invalid or expired");

    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(plain) } }),
      prisma.passwordResetToken.update({ where: { id: reset.id }, data: { usedAt: new Date() } }),
    ]);
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
    const userId = token ? verifyToken(token, "refresh") : null;
    if (!userId) throw new ApiError(401, "UNAUTHORIZED", "Invalid or expired refresh token");
    const user = await userOrThrow(userId);
    ok(res, { ...authResponse(user.id), user: toPublicUser(user) });
  } catch (err) {
    next(err);
  }
});

export default router;