import { describe, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";

const dbIt = makeDbIt();

describe("emergency", () => {
  dbIt("activates and deactivates an alert", async () => {
    const user = await createTestUser();
    const auth = authHeader(user.id);

    const alert = await request(app).post("/api/emergency/alert").set(auth).send({ latitude: 6.5244, longitude: 3.3792 });
    expect(alert.status).toBe(201);
    expect(alert.body.data.alert_status).toBe("active");
    expect(alert.body.data.notified_providers).toBe(0);
    const alertId = alert.body.data.id;

    const deactivate = await request(app).delete(`/api/emergency/alert/${alertId}`).set(auth);
    expect(deactivate.status).toBe(200);

    const again = await request(app).delete(`/api/emergency/alert/${alertId}`).set(auth);
    expect(again.status).toBe(404);
  });

  dbIt("manages contacts with a single primary", async () => {
    const user = await createTestUser();
    const auth = authHeader(user.id);

    const first = await request(app)
      .post("/api/emergency/contacts")
      .set(auth)
      .send({ name: "Mom", phone: "+2348011112222", relationship: "parent", is_primary: true });
    expect(first.status).toBe(201);
    expect(first.body.data.is_primary).toBe(true);

    const second = await request(app)
      .post("/api/emergency/contacts")
      .set(auth)
      .send({ name: "Dad", phone: "+2348033334444", relationship: "parent", is_primary: true });
    expect(second.status).toBe(201);

    // first contact demoted — only one primary allowed
    const list = await request(app).get("/api/emergency/contacts").set(auth);
    expect(list.status).toBe(200);
    const primaries = list.body.data.filter((c: { is_primary: boolean }) => c.is_primary);
    expect(primaries).toHaveLength(1);
    expect(primaries[0].id).toBe(second.body.data.id);

    const update = await request(app)
      .put(`/api/emergency/contacts/${second.body.data.id}`)
      .set(auth)
      .send({ relationship: "guardian" });
    expect(update.status).toBe(200);
    expect(update.body.data.relationship).toBe("guardian");

    const del = await request(app).delete(`/api/emergency/contacts/${second.body.data.id}`).set(auth);
    expect(del.status).toBe(200);

    const rename = await request(app)
      .put(`/api/emergency/contacts/${first.body.data.id}`)
      .set(auth)
      .send({ name: "Mommy" });
    expect(rename.status).toBe(200);
    expect(rename.body.data.name).toBe("Mommy");
  });

  dbIt("validates phone format", async () => {
    const user = await createTestUser();
    const res = await request(app)
      .post("/api/emergency/contacts")
      .set(authHeader(user.id))
      .send({ name: "Bad", phone: "0801112222" });
    expect(res.status).toBe(422);
  });
});