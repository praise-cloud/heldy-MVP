import { describe, expect } from "vitest";
import { app, request, makeDbIt, createTestUser, authHeader } from "./helpers";
import { prisma } from "../lib/prisma";

const dbIt = makeDbIt();

describe("providers", () => {
  dbIt("lists, gets, connects, accepts and disconnects a provider", async () => {
    const user = await createTestUser();
    const provider = await prisma.healthcareProvider.create({
      data: {
        providerName: "Test Clinic",
        providerType: "CLINIC",
        specialty: "Family Medicine",
        city: "Lagos",
        phone: "+2348000000001",
      },
    });
    const auth = authHeader(user.id);

    const list = await request(app).get("/api/providers").set(auth).query({ q: "Test Clinic", city: "Lagos" });
    expect(list.status).toBe(200);
    expect(list.body.data.map((p: { id: string }) => p.id)).toContain(provider.id);

    const invalidType = await request(app).get("/api/providers").set(auth).query({ type: "nope" });
    expect(invalidType.status).toBe(200);

    const one = await request(app).get(`/api/providers/${provider.id}`).set(auth);
    expect(one.status).toBe(200);
    expect(one.body.data.is_connected).toBe(false);

    const connect = await request(app).post(`/api/providers/${provider.id}/connect`).set(auth);
    expect(connect.status).toBe(201);
    expect(connect.body.data.connection_status).toBe("pending");
    const connId = connect.body.data.id;

    const conns = await request(app).get("/api/providers/connections").set(auth);
    expect(conns.status).toBe(200);
    expect(conns.body.data[0].provider.id).toBe(provider.id);

    const accept = await request(app)
      .put(`/api/providers/connections/${connId}`)
      .set(auth)
      .send({ connection_status: "accepted" });
    expect(accept.status).toBe(200);
    expect(accept.body.data.connection_status).toBe("accepted");
    expect(accept.body.data.accepted_at).toBeTruthy();

    const connected = await request(app).get(`/api/providers/${provider.id}`).set(auth);
    expect(connected.body.data.is_connected).toBe(true);

    const disconnect = await request(app).delete(`/api/providers/connections/${connId}`).set(auth);
    expect(disconnect.status).toBe(200);

    const after = await request(app).get(`/api/providers/${provider.id}`).set(auth);
    expect(after.body.data.connection_status).toBe("disconnected");

    const missing = await request(app)
      .post("/api/providers/00000000-0000-0000-0000-000000000000/connect")
      .set(auth);
    expect(missing.status).toBe(404);
  });
});