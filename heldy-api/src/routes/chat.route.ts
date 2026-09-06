import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { ok } from "../lib/respond";
import { qnum, pid } from "../lib/query";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { ApiError } from "../middleware/error";

const router = Router();
router.use(requireAuth);

const conversationSchema = z.object({
  provider_id: z.string().uuid("provider_id is required"),
});

const conversationParam = z.object({ conversationId: z.string().uuid("Invalid conversation id") });

const messageSchema = z.object({
  message: z.string().trim().min(1, "message is required").max(5000),
});

const providerSelect = { id: true, providerName: true, specialty: true } as const;

async function ownConversation(userId: string, conversationId: string) {
  const convo = await prisma.chatConversation.findFirst({
    where: { id: conversationId, userId },
    include: { provider: { select: providerSelect } },
  });
  if (!convo) throw new ApiError(404, "NOT_FOUND", "Conversation not found");
  return convo;
}

function toMessageDto(m: { id: string; senderId: string; senderType: string; message: string; createdAt: Date; isRead: boolean }) {
  return {
    id: m.id,
    sender_id: m.senderId,
    sender_type: m.senderType.toLowerCase(),
    message: m.message,
    created_at: m.createdAt,
    is_read: m.isRead,
  };
}

router.get("/conversations", async (req, res, next) => {
  try {
    const conversations = await prisma.chatConversation.findMany({
      where: { userId: req.userId },
      orderBy: { lastMessageAt: "desc" },
      include: {
        provider: { select: providerSelect },
        messages: { orderBy: { createdAt: "desc" }, take: 1 },
        _count: { select: { messages: { where: { senderType: "PROVIDER", isRead: false } } } },
      },
    });
    ok(
      res,
      conversations.map((c) => ({
        id: c.id,
        provider: { id: c.provider.id, provider_name: c.provider.providerName, specialty: c.provider.specialty },
        last_message: c.messages[0]?.message ?? null,
        last_message_at: c.messages[0]?.createdAt ?? null,
        unread_count: c._count.messages,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.post("/conversations", validate({ body: conversationSchema }), async (req, res, next) => {
  try {
    const provider = await prisma.healthcareProvider.findUnique({ where: { id: req.body.provider_id } });
    if (!provider) throw new ApiError(404, "NOT_FOUND", "Provider not found");

    const convo = await prisma.chatConversation.upsert({
      where: { userId_providerId: { userId: req.userId!, providerId: provider.id } },
      update: {},
      create: { userId: req.userId!, providerId: provider.id },
      include: { provider: { select: providerSelect } },
    });
    ok(
      res,
      {
        id: convo.id,
        provider: { id: convo.provider.id, provider_name: convo.provider.providerName, specialty: convo.provider.specialty },
        last_message: null,
        last_message_at: null,
        unread_count: 0,
      },
      undefined,
      201
    );
  } catch (err) {
    next(err);
  }
});

router.get("/:conversationId/messages", validate({ params: conversationParam }), async (req, res, next) => {
  try {
    const convo = await ownConversation(req.userId!, pid(req.params.conversationId));
    const limit = qnum(req.query.limit, 50, 100);
    const page = qnum(req.query.page, 1, 100000);

    // Reading marks provider messages as read.
    await prisma.chatMessage.updateMany({
      where: { conversationId: convo.id, senderType: "PROVIDER", isRead: false },
      data: { isRead: true, readAt: new Date() },
    });

    const [total, messages] = await prisma.$transaction([
      prisma.chatMessage.count({ where: { conversationId: convo.id } }),
      prisma.chatMessage.findMany({
        where: { conversationId: convo.id },
        orderBy: { createdAt: "asc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    ok(res, messages.map(toMessageDto), { total, page, limit });
  } catch (err) {
    next(err);
  }
});

router.post("/:conversationId/messages", validate({ params: conversationParam, body: messageSchema }), async (req, res, next) => {
  try {
    const convo = await ownConversation(req.userId!, pid(req.params.conversationId));
    const message = await prisma.chatMessage.create({
      data: { conversationId: convo.id, senderId: req.userId!, senderType: "USER", message: req.body.message },
    });
    await prisma.chatConversation.update({ where: { id: convo.id }, data: { lastMessageAt: new Date() } });
    ok(res, toMessageDto(message), undefined, 201);
  } catch (err) {
    next(err);
  }
});

export default router;