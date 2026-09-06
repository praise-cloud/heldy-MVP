import { Router } from "express";
import { z } from "zod";
import type { ProviderType } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { qnum, pid } from "../lib/query";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const idParam = z.object({ id: z.string().uuid("Invalid provider id") });
const connectionParam = z.object({ id: z.string().uuid("Invalid connection id") });

const statusSchema = z.object({
  connection_status: z.enum(["pending", "accepted", "declined", "disconnected"]),
});

const PROVIDER_TYPES = ["hospital", "clinic", "specialist", "diagnostic_center"] as const;

function toProviderDto(p: {
  id: string;
  providerName: string;
  providerType: string;
  specialty: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  rating: unknown;
  reviewCount: number;
  is_connected?: boolean;
  connection_status?: string | null;
}) {
  return {
    id: p.id,
    provider_name: p.providerName,
    provider_type: p.providerType.toLowerCase(),
    specialty: p.specialty,
    address: p.address,
    city: p.city,
    state: p.state,
    phone: p.phone,
    email: p.email,
    website: p.website,
    rating: p.rating === null ? null : Number(p.rating),
    review_count: p.reviewCount,
    is_connected: p.is_connected ?? false,
    connection_status: p.connection_status ?? null,
  };
}

const providerSelect = {
  id: true,
  providerName: true,
  providerType: true,
  specialty: true,
  address: true,
  city: true,
  state: true,
  phone: true,
  email: true,
  website: true,
  rating: true,
  reviewCount: true,
} as const;

router.get("/", async (req, res, next) => {
  try {
    const limit = qnum(req.query.limit, 20, 100);
    const page = qnum(req.query.page, 1, 100000);
    const { q, type, city } = req.query;
    const providerType = (
      typeof type === "string" && (PROVIDER_TYPES as readonly string[]).includes(type) ? type.toUpperCase() : undefined
    ) as ProviderType | undefined;

    const where = {
      providerType,
      city: typeof city === "string" && city.trim() ? { contains: city.trim(), mode: "insensitive" as const } : undefined,
      OR:
        typeof q === "string" && q.trim()
          ? [
              { providerName: { contains: q.trim(), mode: "insensitive" as const } },
              { specialty: { contains: q.trim(), mode: "insensitive" as const } },
            ]
          : undefined,
    };

    const [total, providers] = await prisma.$transaction([
      prisma.healthcareProvider.count({ where }),
      prisma.healthcareProvider.findMany({
        where,
        orderBy: { providerName: "asc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { connections: { where: { userId: req.userId }, select: { connectionStatus: true } } },
      }),
    ]);

    ok(res, providers.map((p) => toProviderDto({ ...p, is_connected: p.connections.some((c) => c.connectionStatus === "ACCEPTED") })), { total, page, limit });
  } catch (err) {
    next(err);
  }
});

router.get("/connections", async (req, res, next) => {
  try {
    const connections = await prisma.providerConnection.findMany({
      where: { userId: req.userId },
      orderBy: { requestedAt: "desc" },
      include: { provider: { select: { ...providerSelect, connections: false } } },
    });
    ok(
      res,
      connections.map((c) => ({
        id: c.id,
        provider: toProviderDto({ ...c.provider, is_connected: c.connectionStatus === "ACCEPTED", connection_status: c.connectionStatus.toLowerCase() }),
        connection_status: c.connectionStatus.toLowerCase(),
        requested_at: c.requestedAt,
        accepted_at: c.acceptedAt,
        connected_at: c.connectedAt,
        disconnected_at: c.disconnectedAt,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.get("/:id", validate({ params: idParam }), async (req, res, next) => {
  try {
    const provider = await prisma.healthcareProvider.findUnique({
      where: { id: pid(req.params.id) },
      include: { connections: { where: { userId: req.userId }, select: { connectionStatus: true } } },
    });
    if (!provider) throw new ApiError(404, "NOT_FOUND", "Provider not found");
    const conn = provider.connections[0]?.connectionStatus;
    ok(res, toProviderDto({ ...provider, is_connected: conn === "ACCEPTED", connection_status: conn?.toLowerCase() ?? null }));
  } catch (err) {
    next(err);
  }
});

router.post("/:id/connect", validate({ params: idParam }), async (req, res, next) => {
  try {
    const provider = await prisma.healthcareProvider.findUnique({ where: { id: pid(req.params.id) } });
    if (!provider) throw new ApiError(404, "NOT_FOUND", "Provider not found");

    const existing = await prisma.providerConnection.findUnique({
      where: { userId_providerId: { userId: req.userId!, providerId: provider.id } },
    });
    const conn =
      existing ??
      (await prisma.providerConnection.create({
        data: { userId: req.userId!, providerId: provider.id, connectionStatus: "PENDING" },
      }));

    ok(
      res,
      {
        id: conn.id,
        provider_id: conn.providerId,
        connection_status: conn.connectionStatus.toLowerCase(),
        requested_at: conn.requestedAt,
      },
      undefined,
      201
    );
  } catch (err) {
    next(err);
  }
});

router.put("/connections/:id", validate({ params: connectionParam, body: statusSchema }), async (req, res, next) => {
  try {
    const conn = await prisma.providerConnection.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!conn) throw new ApiError(404, "NOT_FOUND", "Connection not found");

    const status = req.body.connection_status.toUpperCase();
    const now = new Date();
    const updated = await prisma.providerConnection.update({
      where: { id: conn.id },
      data: {
        connectionStatus: status,
        acceptedAt: status === "ACCEPTED" ? now : undefined,
        connectedAt: status === "ACCEPTED" ? now : undefined,
        disconnectedAt: status === "DISCONNECTED" ? now : undefined,
      },
    });
    ok(res, {
      id: updated.id,
      provider_id: updated.providerId,
      connection_status: updated.connectionStatus.toLowerCase(),
      requested_at: updated.requestedAt,
      accepted_at: updated.acceptedAt,
      connected_at: updated.connectedAt,
      disconnected_at: updated.disconnectedAt,
    });
  } catch (err) {
    next(err);
  }
});

router.delete("/connections/:id", validate({ params: connectionParam }), async (req, res, next) => {
  try {
    const conn = await prisma.providerConnection.findFirst({ where: { id: pid(req.params.id), userId: req.userId } });
    if (!conn) throw new ApiError(404, "NOT_FOUND", "Connection not found");
    await prisma.providerConnection.update({
      where: { id: conn.id },
      data: { connectionStatus: "DISCONNECTED", disconnectedAt: new Date() },
    });
    ok(res, null);
  } catch (err) {
    next(err);
  }
});

export default router;