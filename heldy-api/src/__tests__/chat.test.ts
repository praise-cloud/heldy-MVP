import { describe, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";
import { prisma } from "../lib/prisma";

const dbIt = makeDbIt();

describe("chat", () => {
  dbIt("creates a conversation, sends and reads messages", async () => {
    const user = await createTestUser();
    const provider = await prisma.healthcareProvider.create({
      data: { providerName: "Chat Clinic", providerType: "CLINIC", specialty: "Cardiology" },
    });
    const auth = authHeader(user.id);

    const create = await request(app).post("/api/chat/conversations").set(auth).send({ provider_id: provider.id });
    expect(create.status).toBe(201);
    const convoId = create.body.data.id;

    // upsert — same provider returns the same conversation
    const again = await request(app).post("/api/chat/conversations").set(auth).send({ provider_id: provider.id });
    expect(again.status).toBe(201);
    expect(again.body.data.id).toBe(convoId);

    const send = await request(app).post(`/api/chat/${convoId}/messages`).set(auth).send({ message: "Hello, is this available?" });
    expect(send.status).toBe(201);
    expect(send.body.data.sender_type).toBe("user");

    // provider reply via direct prisma write (simulates provider side)
    await prisma.chatMessage.create({
      data: { conversationId: convoId, senderId: provider.id, senderType: "PROVIDER", message: "Yes, how can I help?" },
    });

    const messages = await request(app).get(`/api/chat/${convoId}/messages`).set(auth);
    expect(messages.status).toBe(200);
    expect(messages.body.meta.total).toBe(2);
    expect(messages.body.data[0].message).toBe("Hello, is this available?");

    // provider message now marked read after listing
    const unread = await prisma.chatMessage.count({ where: { conversationId: convoId, senderType: "PROVIDER", isRead: false } });
    expect(unread).toBe(0);

    const conversations = await request(app).get("/api/chat/conversations").set(auth);
    expect(conversations.status).toBe(200);
    expect(conversations.body.data[0].unread_count).toBe(0);
    expect(conversations.body.data[0].last_message).toBe("Yes, how can I help?");

    const missing = await request(app).post("/api/chat/conversations").set(auth).send({ provider_id: "00000000-0000-0000-0000-000000000000" });
    expect(missing.status).toBe(404);

    const notMine = await request(app).get(`/api/chat/${convoId}/messages`).set(authHeader((await createTestUser()).id));
    expect(notMine.status).toBe(404);
  });
});