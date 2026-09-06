import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { errorHandler, notFoundHandler } from "./middleware/error";
import { apiLimiter } from "./middleware/rateLimit";
import authRoutes from "./routes/auth.route";
import usersRoutes from "./routes/users.route";
import documentsRoutes from "./routes/documents.route";
import categoriesRoutes from "./routes/categories.route";
import sharesRoutes from "./routes/shares.route";
import providersRoutes from "./routes/providers.route";
import emergencyRoutes from "./routes/emergency.route";
import chatRoutes from "./routes/chat.route";
import subscriptionRoutes, { webhookHandler } from "./routes/subscription.route";

export const app = express();

const origins = (process.env.CORS_ORIGINS ?? "*")
  .split(",")
  .map((s) => s.trim());

app.use(helmet());
app.use(cors({ origin: origins.includes("*") ? true : origins }));
app.use(express.json({ limit: "1mb" }));
app.use(apiLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/documents", documentsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/shares", sharesRoutes);
app.use("/api/providers", providersRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/subscription", subscriptionRoutes);

// Stripe needs the raw body for signature verification.
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), webhookHandler);

app.use(notFoundHandler);
app.use(errorHandler);