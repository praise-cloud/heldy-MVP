import { Router } from "express";
import { z } from "zod";
import { randomBytes } from "node:crypto";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { pid } from "../lib/query";
import { getFileUrl } from "../lib/storage";
import { toPersonName } from "../lib/mappers";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";
import { sharedLimiter } from "../middleware/rateLimit";

const router = Router();

const SHARE_BASE_URL = process.env.SHARE_BASE_URL ?? "https://heldy.com";

const createSchema = z.object({
  document_id: z.string().uuid("document_id is required"),
  share_type: z.enum(["individual", "all", "category"]).default("individual"),
  expiration_days: z.coerce.number().int().min(1).max(30).default(7),
  shared_with_email: z.string().email().optional().nullable(),
});

const idParam = z.object({ id: z.string().uuid("Invalid share id") });
const tokenParam = z.object({ token: z.string().min(10).max(255) });

async function toShareDto(share: {
  id: string;
  shareToken: string;
  shareType: string;
  expirationDate: Date | null;
  accessCount: number;
  isActive: boolean;
  createdAt: Date;
  document?: { id: string; fileName: string } | null;
}) {
  return {
    id: share.id,
    share_token: share.shareToken,
    share_url: `${SHARE_BASE_URL}/shared/${share.shareToken}`,
    share_type: share.shareType.toLowerCase(),
    document: share.document ? { id: share.document.id, file_name: share.document.fileName } : null,
    expiration_date: share.expirationDate,
    access_count: share.accessCount,
    is_active: share.isActive,
    created_at: share.createdAt,
  };
}

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const shares = await prisma.documentShare.findMany({
      where: { userId: req.userId, isActive: true },
      orderBy: { createdAt: "desc" },
      include: { document: { select: { id: true, fileName: true } } },
    });
    ok(res, await Promise.all(shares.map((s) => toShareDto(s))));
  } catch (err) {
    next(err);
  }
});

router.post("/", requireAuth, validate({ body: createSchema }), async (req, res, next) => {
  try {
    const { document_id, share_type, expiration_days, shared_with_email } = req.body;
    const doc = await prisma.document.findFirst({ where: { id: document_id, userId: req.userId, isDeleted: false } });
    if (!doc) throw new ApiError(404, "NOT_FOUND", "Document not found");

    const shareToken = randomBytes(16).toString("hex");
    const share = await prisma.documentShare.create({
      data: {
        userId: req.userId!,
        shareToken,
        shareType: share_type.toUpperCase(),
        documentId: doc.id,
        sharedWithEmail: shared_with_email ?? null,
        expirationDate: new Date(Date.now() + expiration_days * 24 * 60 * 60 * 1000),
      },
    });
    ok(
      res,
      {
        id: share.id,
        share_token: share.shareToken,
        share_url: `${SHARE_BASE_URL}/shared/${share.shareToken}`,
        expiration_date: share.expirationDate,
      },
      undefined,
      201
    );
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, validate({ params: idParam }), async (req, res, next) => {
  try {
    const share = await prisma.documentShare.findFirst({ where: { id: pid(req.params.id), userId: req.userId, isActive: true } });
    if (!share) throw new ApiError(404, "NOT_FOUND", "Share not found");
    await prisma.documentShare.update({ where: { id: share.id }, data: { isActive: false } });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

// Public — no auth. Ordered before /:id-style routes.
router.get("/shared/:token", sharedLimiter, validate({ params: tokenParam }), async (req, res, next) => {
  try {
    const share = await prisma.documentShare.findFirst({
      where: { shareToken: pid(req.params.token), isActive: true },
      include: {
        document: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
    });
    const expired = !share || (share.expirationDate !== null && share.expirationDate < new Date());
    if (!share || expired || !share.document || share.document.isDeleted) {
      throw new ApiError(404, "NOT_FOUND", "Share link is invalid or expired");
    }

    const fileUrl = await getFileUrl(share.document.filePath);
    await prisma.$transaction([
      prisma.documentShare.update({ where: { id: share.id }, data: { accessCount: { increment: 1 }, accessedAt: new Date() } }),
      prisma.shareAccessLog.create({ data: { shareId: share.id, ipAddress: req.ip ?? null, userAgent: req.headers["user-agent"] ?? null } }),
    ]);

    ok(res, {
      document: {
        id: share.document.id,
        file_name: share.document.fileName,
        file_url: fileUrl,
        file_type: share.document.fileType,
      },
      shared_by: toPersonName(share.document.user),
      expiration_date: share.expirationDate,
    });
  } catch (err) {
    next(err);
  }
});

export default router;