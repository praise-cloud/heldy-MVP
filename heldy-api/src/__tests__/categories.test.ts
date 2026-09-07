import { describe, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";

const dbIt = makeDbIt();

describe("categories", () => {
  dbIt("creates, lists, renames, conflicts and deletes", async () => {
    const user = await createTestUser();
    const auth = authHeader(user.id);

    const create = await request(app).post("/api/categories").set(auth).send({ category_name: "Lab Results" });
    expect(create.status).toBe(201);
    expect(create.body.data.category_name).toBe("Lab Results");
    expect(create.body.data.is_custom).toBe(true);
    const catId = create.body.data.id;

    const dup = await request(app).post("/api/categories").set(auth).send({ category_name: "Lab Results" });
    expect(dup.status).toBe(409);
    expect(dup.body.error.code).toBe("CONFLICT");

    const list = await request(app).get("/api/categories").set(auth);
    expect(list.status).toBe(200);
    expect(list.body.data.some((c: { id: string }) => c.id === catId)).toBe(true);

    const rename = await request(app).put(`/api/categories/${catId}`).set(auth).send({ category_name: "Bloodwork" });
    expect(rename.status).toBe(200);
    expect(rename.body.data.category_name).toBe("Bloodwork");

    const del = await request(app).delete(`/api/categories/${catId}`).set(auth);
    expect(del.status).toBe(200);

    const gone = await request(app).get(`/api/categories/${catId}`).set(auth);
    expect(gone.status).toBe(404);
  });

  dbIt("isolates categories per user", async () => {
    const [a, b] = [await createTestUser(), await createTestUser()];
    const create = await request(app).post("/api/categories").set(authHeader(a.id)).send({ category_name: "X-Ray" });
    const catId = create.body.data.id;

    const other = await request(app).put(`/api/categories/${catId}`).set(authHeader(b.id)).send({ category_name: "Hacked" });
    expect(other.status).toBe(404);
  });
});