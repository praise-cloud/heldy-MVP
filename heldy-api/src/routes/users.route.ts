import { Router } from "express";
import { z } from "zod";
import { hashPassword, verifyPassword } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { toFullUser } from "../lib/mappers";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const updateSchema = z.object({
  first_name: z.string().trim().min(1).max(100).optional(),
  last_name: z.string().trim().min(1).max(100).optional(),
  phone: z.string().regex(/^\+[1-9]\d{6,14}$/).optional().nullable(),
  age: z.number().int().min(0).max(130).optional().nullable(),
  gender: z.string().trim().max(20).optional().nullable(),
  blood_type: z.string().trim().max(10).optional().nullable(),
  emergency_contact_name: z.string().trim().max(100).optional().nullable(),
  emergency_contact_phone: z.string().trim().max(20).optional().nullable(),
});

const passwordSchema = z.object({
  current_password: z.string().min(1, "Current password is required"),
  new_password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64)
    .regex(/[a-z]/, "Must include a lowercase letter")
    .regex(/[A-Z]/, "Must include an uppercase letter")
    .regex(/\d/, "Must include a number"),
});

router.get("/me", async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) throw new ApiError(404, "NOT_FOUND", "User not found");
    ok(res, toFullUser(user));
  } catch (err) {
    next(err);
  }
});

router.put("/me", validate({ body: updateSchema }), async (req, res, next) => {
  try {
    const { first_name, last_name, phone, age, gender, blood_type, emergency_contact_name, emergency_contact_phone } = req.body;
    const user = await prisma.user.update({
      where: { id: req.userId },
      data: {
        firstName: first_name,
        lastName: last_name,
        phone,
        age,
        gender,
        bloodType: blood_type,
        emergencyContactName: emergency_contact_name,
        emergencyContactPhone: emergency_contact_phone,
      },
    });
    ok(res, toFullUser(user));
  } catch (err) {
    next(err);
  }
});

router.delete("/me", async (req, res, next) => {
  try {
    const now = new Date();
    const [user] = await prisma.$transaction([
      prisma.user.update({
        where: { id: req.userId },
        data: { accountStatus: "DELETED", deletedAt: now },
      }),
      prisma.documentShare.updateMany({ where: { userId: req.userId, isActive: true }, data: { isActive: false } }),
    ]);
    // poison tokens by rotating the secret? MVP: JWT check reloads the user each request → deleted users are rejected by requireAuth.
    void user;
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

router.put("/me/password", validate({ body: passwordSchema }), async (req, res, next) => {
  try {
    const { current_password, new_password } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user || !(await verifyPassword(current_password, user.passwordHash))) {
      throw new ApiError(400, "INVALID_PASSWORD", "Current password is incorrect");
    }
    await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(new_password) } });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

export default router;