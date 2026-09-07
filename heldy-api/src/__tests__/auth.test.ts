import { describe, it, expect } from "vitest";
import { app, request, makeDbIt, createTestUser } from "./helpers";
import { generateResetToken } from "../lib/auth";
import { prisma } from "../lib/prisma";

const dbIt = makeDbIt();

describe("auth (no DB)", () => {
  it("rejects signup with weak password", async () => {
    const res = await request(app).post("/api/auth/signup").send({ email: "a@b.co", password: "short" });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("rejects login with missing fields", async () => {
    const res = await request(app).post("/api/auth/login").send({});
    expect(res.status).toBe(422);
  });

  it("returns 401 without token on protected route", async () => {
    const res = await request(app).get("/api/users/me");
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("UNAUTHORIZED");
  });
});

describe("auth + users (DB)", () => {
  dbIt("signs up, logs in, refreshes, reads me, changes password, deletes", async () => {
    const email = `flow-${Date.now()}@tests.heldy`;
    const password = "Secret123";

    const signup = await request(app).post("/api/auth/signup").send({
      email,
      password,
      first_name: "Ada",
      last_name: "Lovelace",
      phone: "+2348011111111",
    });
    expect(signup.status).toBe(201);
    expect(signup.body.data.token).toBeTruthy();
    expect(signup.body.data.refresh_token).toBeTruthy();
    expect(signup.body.data.user.email).toBe(email);

    const dup = await request(app).post("/api/auth/signup").send({ email, password });
    expect(dup.status).toBe(409);
    expect(dup.body.error.code).toBe("CONFLICT");

    const badLogin = await request(app).post("/api/auth/login").send({ email, password: "WrongPass1" });
    expect(badLogin.status).toBe(401);

    const login = await request(app).post("/api/auth/login").send({ email, password });
    expect(login.status).toBe(200);
    const { token, refresh_token } = login.body.data;

    const me = await request(app).get("/api/users/me").set("Authorization", `Bearer ${token}`);
    expect(me.status).toBe(200);
    expect(me.body.data.email).toBe(email);

    const refresh = await request(app).post("/api/auth/refresh").set("Authorization", `Bearer ${refresh_token}`);
    expect(refresh.status).toBe(200);
    expect(refresh.body.data.token).toBeTruthy();

    const badRefresh = await request(app).post("/api/auth/refresh").set("Authorization", `Bearer ${token}`);
    expect(badRefresh.status).toBe(401);

    const profile = await request(app)
      .put("/api/users/me")
      .set("Authorization", `Bearer ${token}`)
      .send({ first_name: "Ada", last_name: "King", blood_type: "O+" });
    expect(profile.status).toBe(200);
    expect(profile.body.data.last_name).toBe("King");
    expect(profile.body.data.blood_type).toBe("O+");

    const badPw = await request(app)
      .put("/api/users/me/password")
      .set("Authorization", `Bearer ${token}`)
      .send({ current_password: "nope", new_password: "NewSecret1" });
    expect(badPw.status).toBe(400);
    expect(badPw.body.error.code).toBe("INVALID_PASSWORD");

    const okPw = await request(app)
      .put("/api/users/me/password")
      .set("Authorization", `Bearer ${token}`)
      .send({ current_password: password, new_password: "NewSecret1" });
    expect(okPw.status).toBe(200);

    const oldLogin = await request(app).post("/api/auth/login").send({ email, password });
    expect(oldLogin.status).toBe(401);

    const logout = await request(app).post("/api/auth/logout").set("Authorization", `Bearer ${token}`);
    expect(logout.status).toBe(200);

    const deleted = await request(app).delete("/api/users/me").set("Authorization", `Bearer ${token}`);
    expect(deleted.status).toBe(200);

    const afterDelete = await request(app).get("/api/users/me").set("Authorization", `Bearer ${token}`);
    expect(afterDelete.status).toBe(401);
  });

  dbIt("resets password via reset token", async () => {
    const user = await createTestUser();

    // forgot-password never reveals whether the email exists
    const forgot = await request(app).post("/api/auth/forgot-password").send({ email: user.email });
    expect(forgot.status).toBe(200);
    const ghost = await request(app).post("/api/auth/forgot-password").send({ email: "nobody@tests.heldy" });
    expect(ghost.status).toBe(200);

    const token = generateResetToken();
    await prisma.passwordResetToken.create({
      data: { userId: user.id, token, expiresAt: new Date(Date.now() + 3600_000) },
    });

    const reset = await request(app)
      .post("/api/auth/reset-password")
      .send({ token, password: "BrandNew9" });
    expect(reset.status).toBe(200);

    const login = await request(app).post("/api/auth/login").send({ email: user.email, password: "BrandNew9" });
    expect(login.status).toBe(200);

    const replay = await request(app).post("/api/auth/reset-password").send({ token, password: "BrandNew9" });
    expect(replay.status).toBe(400);
    expect(replay.body.error.code).toBe("INVALID_TOKEN");
  });
});