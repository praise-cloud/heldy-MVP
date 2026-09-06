import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { pid } from "../lib/query";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const alertSchema = z.object({
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
});

const alertParam = z.object({ id: z.string().uuid("Invalid alert id") });

const contactSchema = z.object({
  name: z.string().trim().min(1, "name is required").max(100),
  phone: z.string().regex(/^\+[1-9]\d{6,14}$/, "Phone must be in international format"),
  relationship: z.string().trim().max(50).optional().nullable(),
  is_primary: z.boolean().optional().default(false),
});

const contactUpdateSchema = contactSchema.partial();

const contactParam = z.object({ id: z.string().uuid("Invalid contact id") });

function toContactDto(c: {
  id: string;
  name: string;
  phone: string;
  relationship: string | null;
  isPrimary: boolean;
}) {
  return { id: c.id, name: c.name, phone: c.phone, relationship: c.relationship, is_primary: c.isPrimary };
}

router.post("/alert", validate({ body: alertSchema }), async (req, res, next) => {
  try {
    const { latitude, longitude } = req.body;
    const alert = await prisma.emergencyAlert.create({
      data: { userId: req.userId!, userLatitude: latitude, userLongitude: longitude },
    });
    const notifiedProviders = await prisma.providerConnection.count({
      where: { userId: req.userId, connectionStatus: "ACCEPTED" },
    });
    ok(
      res,
      {
        id: alert.id,
        alert_status: alert.alertStatus.toLowerCase(),
        created_at: alert.createdAt,
        notified_providers: notifiedProviders,
      },
      undefined,
      201
    );
  } catch (err) {
    next(err);
  }
});

router.delete("/alert/:id", validate({ params: alertParam }), async (req, res, next) => {
  try {
    const alert = await prisma.emergencyAlert.findFirst({
      where: { id: pid(req.params.id), userId: req.userId, alertStatus: "ACTIVE" },
    });
    if (!alert) throw new ApiError(404, "NOT_FOUND", "Active alert not found");
    await prisma.emergencyAlert.update({
      where: { id: alert.id },
      data: { alertStatus: "DEACTIVATED", deactivatedAt: new Date() },
    });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

router.get("/contacts", async (req, res, next) => {
  try {
    const contacts = await prisma.emergencyContact.findMany({
      where: { userId: req.userId },
      orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
    });
    ok(res, contacts.map(toContactDto));
  } catch (err) {
    next(err);
  }
});

async function setPrimaryUniqueness(userId: string, primaryId: string) {
  // Only one contact can be primary — demote others.
  await prisma.emergencyContact.updateMany({
    where: { userId, id: { not: primaryId }, isPrimary: true },
    data: { isPrimary: false },
  });
}

router.post("/contacts", validate({ body: contactSchema }), async (req, res, next) => {
  try {
    const { name, phone, relationship, is_primary } = req.body;
    const contact = await prisma.emergencyContact.create({
      data: { userId: req.userId!, name, phone, relationship: relationship ?? null, isPrimary: is_primary },
    });
    if (is_primary) await setPrimaryUniqueness(req.userId!, contact.id);
    ok(res, toContactDto(contact), undefined, 201);
  } catch (err) {
    next(err);
  }
});

router.put("/contacts/:id", validate({ params: contactParam, body: contactUpdateSchema }), async (req, res, next) => {
  try {
    const existing = await prisma.emergencyContact.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Contact not found");

    const { name, phone, relationship, is_primary } = req.body;
    const contact = await prisma.emergencyContact.update({
      where: { id: existing.id },
      data: {
        name,
        phone,
        relationship: relationship === undefined ? undefined : relationship ?? null,
        isPrimary: is_primary,
      },
    });
    if (is_primary) await setPrimaryUniqueness(req.userId!, contact.id);
    ok(res, toContactDto(contact));
  } catch (err) {
    next(err);
  }
});

router.delete("/contacts/:id", validate({ params: contactParam }), async (req, res, next) => {
  try {
    const existing = await prisma.emergencyContact.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!existing) throw new ApiError(404, "NOT_FOUND", "Contact not found");
    await prisma.emergencyContact.delete({ where: { id: existing.id } });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

export default router;