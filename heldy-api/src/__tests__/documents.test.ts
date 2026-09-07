import { describe, it, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";

const dbIt = makeDbIt();

function sampleFile() {
  return Buffer.from("hello heldy", "utf8");
}

describe("documents", () => {
  dbIt("rejects upload without a file", async () => {
    const user = await createTestUser();
    const res = await request(app).post("/api/documents").set(authHeader(user.id)).field("title", "x");
    expect(res.status).toBe(422);
  });

  dbIt("rejects unsupported file type", async () => {
    const user = await createTestUser();
    const res = await request(app)
      .post("/api/documents")
      .set(authHeader(user.id))
      .field("title", "evil.exe")
      .attach("file", sampleFile(), { filename: "evil.exe", contentType: "application/x-msdownload" });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  dbIt("uploads, lists, reads, updates, downloads and soft-deletes a document", async () => {
    const user = await createTestUser();
    const auth = authHeader(user.id);

    const upload = await request(app)
      .post("/api/documents")
      .set(auth)
      .field("title", "lab-results.txt")
      .field("notes", "first visit")
      .attach("file", sampleFile(), { filename: "lab-results.txt", contentType: "text/plain" });
    expect(upload.status).toBe(201);
    expect(upload.body.data.file_name).toBe("lab-results.txt");
    expect(upload.body.data.file_size).toBe(sampleFile().length);
    expect(upload.body.data.file_type).toBe("text/plain");
    const docId = upload.body.data.id;

    const list = await request(app).get("/api/documents").set(auth);
    expect(list.status).toBe(200);
    expect(list.body.meta.total).toBeGreaterThanOrEqual(1);
    expect(list.body.data.some((d: { id: string }) => d.id === docId)).toBe(true);

    const one = await request(app).get(`/api/documents/${docId}`).set(auth);
    expect(one.status).toBe(200);
    expect(one.body.data.category).toBeNull();

    const update = await request(app)
      .put(`/api/documents/${docId}`)
      .set(auth)
      .send({ notes: "updated notes", file_name: "renamed.txt" });
    expect(update.status).toBe(200);
    expect(update.body.data.notes).toBe("updated notes");
    expect(update.body.data.file_name).toBe("renamed.txt");

    const download = await request(app).get(`/api/documents/${docId}/download`).set(auth);
    expect(download.status).toBe(200);
    expect(download.headers["content-type"]).toBe("text/plain");
    expect(download.text).toBe("hello heldy");

    const del = await request(app).delete(`/api/documents/${docId}`).set(auth);
    expect(del.status).toBe(200);

    const gone = await request(app).get(`/api/documents/${docId}`).set(auth);
    expect(gone.status).toBe(404);
  });

  dbIt("isolates documents per user", async () => {
    const [a, b] = [await createTestUser(), await createTestUser()];
    const upload = await request(app)
      .post("/api/documents")
      .set(authHeader(a.id))
      .field("title", "private.txt")
      .attach("file", sampleFile(), { filename: "private.txt", contentType: "text/plain" });
    const docId = upload.body.data.id;

    const other = await request(app).get(`/api/documents/${docId}`).set(authHeader(b.id));
    expect(other.status).toBe(404);
  });

  dbIt("rejects invalid document id param", async () => {
    const user = await createTestUser();
    const res = await request(app).get("/api/documents/not-a-uuid").set(authHeader(user.id));
    expect(res.status).toBe(422);
  });
});