import { describe, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";
import { prisma } from "../lib/prisma";
import { randomUUID } from "node:crypto";

const dbIt = makeDbIt();

async function seedDocument(userId: string) {
  return prisma.document.create({
    data: {
      userId,
      fileName: "shared.txt",
      fileSize: 10,
      fileType: "text/plain",
      filePath: `${userId}/${randomUUID()}.txt`,
    },
  });
}

describe("shares", () => {
  dbIt("creates a share, reads it publicly, and deactivates it", async () => {
    const user = await createTestUser();
    const doc = await seedDocument(user.id);
    const auth = authHeader(user.id);

    const create = await request(app)
      .post("/api/shares")
      .set(auth)
      .send({ document_id: doc.id, share_type: "individual", expiration_days: 3 });
    expect(create.status).toBe(201);
    expect(create.body.data.share_token).toMatch(/^[0-9a-f]{32}$/);
    const shareToken = create.body.data.share_token;

    const list = await request(app).get("/api/shares").set(auth);
    expect(list.status).toBe(200);
    expect(list.body.data.some((s: { share_token: string }) => s.share_token === shareToken)).toBe(true);

    // public link — no auth
    const pub = await request(app).get(`/api/shares/shared/${shareToken}`);
    expect(pub.status).toBe(200);
    expect(pub.body.data.document.file_name).toBe("shared.txt");
    expect(pub.body.data.shared_by).toBe("Test User");

    // access count incremented
    const after = await prisma.documentShare.findFirst({ where: { shareToken } });
    expect(after?.accessCount).toBe(1);

    const del = await request(app).delete(`/api/shares/${create.body.data.id}`).set(auth);
    expect(del.status).toBe(200);

    const gone = await request(app).get(`/api/shares/shared/${shareToken}`);
    expect(gone.status).toBe(404);
  });

  dbIt("rejects sharing another user's document", async () => {
    const [a, b] = [await createTestUser(), await createTestUser()];
    const doc = await seedDocument(a.id);
    const res = await request(app)
      .post("/api/shares")
      .set(authHeader(b.id))
      .send({ document_id: doc.id, share_type: "all", expiration_days: 1 });
    expect(res.status).toBe(404);
  });
});